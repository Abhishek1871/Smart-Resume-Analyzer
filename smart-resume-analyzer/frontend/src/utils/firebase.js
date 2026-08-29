// Firebase v9+ Modular SDK
import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';
import { getAuth, GoogleAuthProvider, GithubAuthProvider } from 'firebase/auth';
import { getFirestore, collection, doc, setDoc, getDoc, updateDoc, serverTimestamp, query, where, orderBy, getDocs } from 'firebase/firestore';
import { getStorage, ref, uploadBytesResumable, getDownloadURL, deleteObject } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyAeFL98oh0KlMCgMCbdqfajn4JJayALYqU",
  authDomain: "smart-resume-analyzer-1be8f.firebaseapp.com",
  databaseURL: "https://smart-resume-analyzer-1be8f-default-rtdb.firebaseio.com",
  projectId: "smart-resume-analyzer-1be8f",
  storageBucket: "smart-resume-analyzer-1be8f.firebasestorage.app",
  messagingSenderId: "1002021207077",
  appId: "1:1002021207077:web:516d0ebe8bba447d5bd3cc",
  measurementId: "G-C9ZJFM9KNY"
};

const app = initializeApp(firebaseConfig);

let analytics = null;
if (typeof window !== 'undefined') {
  isSupported().then((supported) => {
    if (supported) analytics = getAnalytics(app);
  });
}
export { analytics };

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// Auth providers
export const googleProvider = new GoogleAuthProvider();
export const githubProvider = new GithubAuthProvider();

console.log('Firebase initialized successfully');

/**
 * Upload profile image to Firebase Storage
 * @param {File} file - The image file to upload
 * @param {string} userId - The user's UID
 * @returns {Promise<{downloadURL: string, filePath: string}>}
 */
export const uploadProfileImage = async (file, userId) => {
  try {
    if (!file) throw new Error('No file provided');
    if (!file.type.startsWith('image/')) throw new Error('Only image files are allowed');
    
    console.log('Starting profile image upload for user:', userId);
    
    const timestamp = Date.now();
    const extension = file.name.split('.').pop();
    const filePath = `profiles/${userId}/${timestamp}_avatar.${extension}`;
    const storageRef = ref(storage, filePath);

    const uploadTask = uploadBytesResumable(storageRef, file, {
      contentType: file.type
    });

    return new Promise((resolve, reject) => {
      uploadTask.on('state_changed', 
        (snapshot) => {
          const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          console.log(`Profile image upload is ${progress}% done`);
        }, 
        (error) => {
          console.error('Profile image upload error:', error);
          reject(error);
        }, 
        async () => {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          console.log('Profile image uploaded successfully:', downloadURL);
          resolve({ downloadURL, filePath });
        }
      );
    });
  } catch (error) {
    console.error('uploadProfileImage error:', error);
    throw error;
  }
};

/**
 * Upload resume to Firebase Storage with progress tracking
 * @param {File} file - The PDF file to upload
 * @param {string} userId - The user's UID
 * @param {Function} onProgress - Callback for upload progress (0-100)
 * @returns {Promise<{downloadURL: string, filePath: string}>}
 */
export const uploadResume = async (file, userId, onProgress = () => {}) => {
  try {
    // Validate file
    if (!file) {
      throw new Error('No file provided');
    }

    const isPdfMime = file.type === 'application/pdf';
    const isPdfExtension = file.name?.toLowerCase().endsWith('.pdf');
    if (!isPdfMime && !isPdfExtension) {
      throw new Error('Only PDF files are allowed');
    }

    if (file.size > 10 * 1024 * 1024) {
      throw new Error('File size exceeds 10MB limit');
    }

    // Create unique filename
    const timestamp = Date.now();
    const sanitizedName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
    const filePath = `resumes/${userId}/${timestamp}_${sanitizedName}`;
    const storageRef = ref(storage, filePath);

    console.log('Starting upload to:', filePath);

    // Upload with progress tracking
    const uploadTask = uploadBytesResumable(storageRef, file, {
      contentType: 'application/pdf',
      customMetadata: {
        userId: userId,
        originalName: file.name,
        uploadedAt: new Date().toISOString()
      }
    });

    // Return promise that resolves with download URL
    return new Promise((resolve, reject) => {
      uploadTask.on(
        'state_changed',
        (snapshot) => {
          const progress = Math.round(
            (snapshot.bytesTransferred / snapshot.totalBytes) * 100
          );
          onProgress(progress);
          console.log('Upload progress:', progress + '%');
        },
        (error) => {
          console.error('Upload error:', error);
          reject(new Error(`Upload failed: ${error.message}`));
        },
        async () => {
          try {
            const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
            console.log('Upload complete. Download URL:', downloadURL);
            resolve({
              downloadURL,
              filePath,
              fileName: file.name,
              fileSize: file.size
            });
          } catch (error) {
            reject(new Error(`Failed to get download URL: ${error.message}`));
          }
        }
      );
    });
  } catch (error) {
    console.error('uploadResume error:', error);
    throw error;
  }
};

/**
 * Save resume analysis to Firestore
 * @param {string} userId - The user's UID
 * @param {Object} data - Analysis data to save
 * @returns {Promise<void>}
 */
export const saveAnalysisToFirestore = async (userId, data) => {
  try {
    const analysisRef = doc(collection(db, 'analyses'));
    const analysisData = {
      userId,
      ...data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };

    await setDoc(analysisRef, analysisData);
    console.log('Analysis saved to Firestore:', analysisRef.id);
    return analysisRef.id;
  } catch (error) {
    console.error('saveAnalysisToFirestore error:', error);
    throw new Error(`Failed to save analysis: ${error.message}`);
  }
};

/**
 * Update existing analysis in Firestore
 * @param {string} analysisId - The analysis document ID
 * @param {Object} data - Data to update
 * @returns {Promise<void>}
 */
export const updateAnalysisInFirestore = async (analysisId, data) => {
  try {
    const analysisRef = doc(db, 'analyses', analysisId);
    await updateDoc(analysisRef, {
      ...data,
      updatedAt: serverTimestamp()
    });
    console.log('Analysis updated:', analysisId);
  } catch (error) {
    console.error('updateAnalysisInFirestore error:', error);
    throw new Error(`Failed to update analysis: ${error.message}`);
  }
};

/**
 * Get user's analysis history
 * @param {string} userId - The user's UID
 * @returns {Promise<Array>}
 */
export const getUserAnalysisHistory = async (userId) => {
  try {
    const q = query(
      collection(db, 'analyses'),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );

    const querySnapshot = await getDocs(q);
    const analyses = [];

    querySnapshot.forEach((doc) => {
      analyses.push({
        id: doc.id,
        ...doc.data()
      });
    });

    return analyses;
  } catch (error) {
    console.error('getUserAnalysisHistory error:', error);
    throw new Error(`Failed to fetch analysis history: ${error.message}`);
  }
};

/**
 * Get analysis by ID
 * @param {string} analysisId - The analysis document ID
 * @returns {Promise<Object|null>}
 */
export const getAnalysisById = async (analysisId) => {
  try {
    const docRef = doc(db, 'analyses', analysisId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return {
        id: docSnap.id,
        ...docSnap.data()
      };
    }
    return null;
  } catch (error) {
    console.error('getAnalysisById error:', error);
    throw new Error(`Failed to fetch analysis: ${error.message}`);
  }
};

/**
 * Delete resume from storage
 * @param {string} filePath - The storage file path
 * @returns {Promise<void>}
 */
export const deleteResume = async (filePath) => {
  try {
    const storageRef = ref(storage, filePath);
    await deleteObject(storageRef);
    console.log('Resume deleted:', filePath);
  } catch (error) {
    console.error('deleteResume error:', error);
    throw new Error(`Failed to delete resume: ${error.message}`);
  }
};

/**
 * Save user profile to Firestore
 * @param {string} userId - The user's UID
 * @param {Object} profileData - User profile data
 * @returns {Promise<void>}
 */
export const saveUserProfile = async (userId, profileData) => {
  try {
    const userRef = doc(db, 'users', userId);
    await setDoc(userRef, {
      ...profileData,
      updatedAt: serverTimestamp()
    }, { merge: true });
    console.log('User profile saved:', userId);
  } catch (error) {
    console.error('saveUserProfile error:', error);
    throw new Error(`Failed to save user profile: ${error.message}`);
  }
};

/**
 * Get user profile from Firestore
 * @param {string} userId - The user's UID
 * @returns {Promise<Object|null>}
 */
export const getUserProfile = async (userId) => {
  try {
    const userRef = doc(db, 'users', userId);
    const docSnap = await getDoc(userRef);

    if (docSnap.exists()) {
      return docSnap.data();
    }
    return null;
  } catch (error) {
    console.error('getUserProfile error:', error);
    throw new Error(`Failed to fetch user profile: ${error.message}`);
  }
};

export default app;
