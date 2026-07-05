import * as React from "react";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Lock, Unlock, Key, CloudUpload, Check, X, LogIn, LogOut, 
  Loader2, Sparkles, Folder, AlertCircle, RefreshCw, Trash2, Image as ImageIcon
} from "lucide-react";
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged, User } from "firebase/auth";
import firebaseConfig from "../../firebase-applet-config.json";

// Initialize Firebase safely
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

interface PartnerAdminProps {
  onImageUploaded: (base64Data: string) => void;
  currentImage: string | null;
  onResetImage: () => void;
}

export default function PartnerAdmin({ onImageUploaded, currentImage, onResetImage }: PartnerAdminProps) {
  const [isOpen, setIsOpen] = useState(false);
  
  // Custom credential authorization
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isAuthorized, setIsAuthorized] = useState(() => {
    return localStorage.getItem("admin_is_authorized") === "true";
  });
  const [loginError, setLoginError] = useState("");

  // Google Drive Authorization via Firebase
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [googleError, setGoogleError] = useState("");

  // Upload Management
  const [uploadMode, setUploadMode] = useState<"local" | "drive">("local");
  const [isDragging, setIsDragging] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<"idle" | "uploading" | "success" | "error">("idle");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadedFiles, setUploadedFiles] = useState<{ id: string; name: string; url: string; base64: string }[]>(() => {
    const saved = localStorage.getItem("uploaded_drive_images");
    return saved ? JSON.parse(saved) : [];
  });
  const [errorMessage, setErrorMessage] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Monitor auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (!currentUser) {
        setAccessToken(null);
      }
    });
    return () => unsubscribe();
  }, []);

  // Sync uploaded images to localStorage
  useEffect(() => {
    localStorage.setItem("uploaded_drive_images", JSON.stringify(uploadedFiles));
  }, [uploadedFiles]);

  // Handle local portal login
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");

    const normUser = username.trim().toUpperCase();
    const normPass = password.trim().toUpperCase();

    if (normUser === "AADITHYAN" && normPass === "AADITHYAN") {
      setIsAuthorized(true);
      localStorage.setItem("admin_is_authorized", "true");
      setUsername("");
      setPassword("");
    } else {
      setLoginError("Invalid clearance credentials. Please verify username and password.");
    }
  };

  // Trigger Google Drive OAuth
  const handleGoogleConnect = async () => {
    setIsGoogleLoading(true);
    setGoogleError("");
    try {
      const provider = new GoogleAuthProvider();
      // Add the Google Drive file scope we requested & provisioned
      provider.addScope("https://www.googleapis.com/auth/drive.file");
      
      const result = await signInWithPopup(auth, provider);
      const credential = GoogleAuthProvider.credentialFromResult(result);
      if (!credential?.accessToken) {
        throw new Error("Failed to secure Google Drive OAuth Access Token.");
      }
      
      setAccessToken(credential.accessToken);
    } catch (err: any) {
      console.error("Google Drive connection error:", err);
      setGoogleError(err.message || "Failed to establish secure Drive connection.");
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setAccessToken(null);
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  const handleLockAdmin = () => {
    setIsAuthorized(false);
    localStorage.removeItem("admin_is_authorized");
    handleLogout();
  };

  // File Upload Logic
  const handleFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      setUploadStatus("error");
      setErrorMessage("Only image files are permitted.");
      return;
    }

    if (uploadMode === "drive" && !accessToken) {
      setUploadStatus("error");
      setErrorMessage("Please authenticate with Google Drive to authorize the upload.");
      return;
    }

    setUploadStatus("uploading");
    setUploadProgress(15);

    try {
      // 1. Convert to local Base64 for instant homepage rendering
      const reader = new FileReader();
      const base64Promise = new Promise<string>((resolve, reject) => {
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      const base64Data = await base64Promise;
      setUploadProgress(50);

      if (uploadMode === "local") {
        setUploadProgress(100);
        setUploadStatus("success");

        const newImageItem = {
          id: `local_${Date.now()}`,
          name: `${file.name} (Local)`,
          url: "",
          base64: base64Data
        };

        setUploadedFiles(prev => [newImageItem, ...prev]);
        
        // Automatically update the showcase on homepage
        onImageUploaded(base64Data);
        return;
      }

      // 2. Perform multipart upload to Google Drive
      const metadata = {
        name: `Swanaya_Showcase_${Date.now()}_${file.name}`,
        mimeType: file.type,
        description: "Uploaded via Aadithyan M Menon Portfolio Console",
      };

      const formData = new FormData();
      formData.append(
        "metadata",
        new Blob([JSON.stringify(metadata)], { type: "application/json" })
      );
      formData.append("file", file);

      setUploadProgress(70);

      const response = await fetch(
        "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,webViewLink,webContentLink",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
          body: formData,
        }
      );

      setUploadProgress(90);

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson.error?.message || `Drive upload failed: status ${response.status}`);
      }

      const driveFile = await response.json();
      setUploadProgress(100);
      setUploadStatus("success");

      const newImageItem = {
        id: driveFile.id,
        name: file.name,
        url: driveFile.webViewLink || driveFile.webContentLink || "",
        base64: base64Data
      };

      setUploadedFiles(prev => [newImageItem, ...prev]);
      
      // Automatically update the showcase on homepage
      onImageUploaded(base64Data);

    } catch (err: any) {
      console.error("File processing failed:", err);
      setUploadStatus("error");
      setErrorMessage(err.message || "An unexpected error occurred during upload.");
    }
  };

  // Drag and Drop event handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const removeImageItem = (id: string) => {
    setUploadedFiles(prev => prev.filter(f => f.id !== id));
  };

  return (
    <>
      {/* Footer trigger button - Highly integrated and premium */}
      <div className="w-full flex justify-center py-4 border-t border-gray-900 bg-gray-950/20">
        <button
          id="partner-portal-trigger"
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gray-950/80 hover:bg-gray-900 border border-gray-850 hover:border-blue-500/30 text-xs font-mono tracking-wider text-gray-400 hover:text-blue-400 transition-all rounded-xl cursor-pointer"
        >
          {isAuthorized ? (
            <>
              <Unlock className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              <span>Admin Console Active</span>
            </>
          ) : (
            <>
              <Lock className="w-3.5 h-3.5" />
              <span>Partner Admin Portal</span>
            </>
          )}
        </button>
      </div>

      {/* Secret Bottom Sheet Drawer */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-end justify-center">
            {/* Backdrop Blur overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-md"
            />

            {/* Bottom Sheet UI */}
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full max-w-2xl bg-gradient-to-b from-[#0b0f19] to-[#04060b] border-t border-gray-800 rounded-t-3xl p-6 shadow-2xl overflow-y-auto max-h-[85vh] z-10"
            >
              {/* Premium top accent line */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-t-full" />

              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-gray-900 mb-6">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/25 flex items-center justify-center text-blue-400">
                    <Key className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-white">
                      Partner Workspace Control
                    </h3>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">
                      Security Clearance Level 3 • Drive Integrator
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 rounded-lg bg-gray-950 hover:bg-gray-900 border border-gray-850 flex items-center justify-center text-gray-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Conditional Content depending on Authorization */}
              {!isAuthorized ? (
                /* LOGIN SCREEN */
                <div className="max-w-md mx-auto py-4">
                  <div className="text-center space-y-2 mb-6">
                    <div className="w-12 h-12 rounded-full bg-blue-500/10 border border-blue-500/25 flex items-center justify-center text-blue-400 mx-auto">
                      <Lock className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-display font-extrabold text-white">
                      Clearance Gate Required
                    </h4>
                    <p className="text-xs text-gray-400 leading-relaxed max-w-xs mx-auto">
                      Access to image showcase systems and cloud Google Drive sync requires administrative credentials.
                    </p>
                  </div>

                  <form onSubmit={handleLoginSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1.5 font-bold">
                        Clearance Username
                      </label>
                      <input
                        type="text"
                        required
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Enter admin username"
                        className="w-full px-4 py-3 bg-gray-950 border border-gray-850 focus:border-blue-500 focus:outline-none rounded-xl text-xs text-white font-sans"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1.5 font-bold">
                        Security Key (Password)
                      </label>
                      <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter cryptographic passphrase"
                        className="w-full px-4 py-3 bg-gray-950 border border-gray-850 focus:border-blue-500 focus:outline-none rounded-xl text-xs text-white font-mono"
                      />
                    </div>

                    {loginError && (
                      <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center gap-2 text-rose-300 text-xs">
                        <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                        <span>{loginError}</span>
                      </div>
                    )}

                    <div className="p-2 bg-blue-500/5 border border-blue-500/10 rounded-xl text-[10px] text-center font-mono text-blue-400">
                      HINT: Use <span className="font-bold text-white">AADITHYAN</span> as username & password
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-blue-500/10"
                    >
                      <LogIn className="w-4 h-4" />
                      <span>Unlock Administrative Console</span>
                    </button>
                  </form>
                </div>
              ) : (
                /* MAIN ADMIN CONSOLE & DRIVE UPLOADER */
                <div className="space-y-6">
                  {/* Authorized Banner */}
                  <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/15 flex items-center justify-between gap-4 flex-wrap">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                        <Check className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-xs text-emerald-400 font-bold font-mono tracking-wider uppercase block">
                          Access Approved
                        </span>
                        <span className="text-[10px] text-gray-400">
                          Welcome back, Aadithyan. Cloud Image pipelines operational.
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={handleLockAdmin}
                      className="px-3 py-1.5 bg-gray-950 hover:bg-gray-900 border border-gray-850 text-[10px] font-mono font-bold uppercase text-gray-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                    >
                      Sign Out
                    </button>
                  </div>

                  {/* Google Drive Linkage Area (Conditional visibility or styling) */}
                  <div className={`p-4 rounded-xl bg-gray-950/60 border transition-all duration-300 ${uploadMode === 'drive' ? 'border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.05)]' : 'border-gray-850 opacity-60'}`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Folder className="w-4 h-4 text-blue-400" />
                        <span className="text-xs font-mono font-bold uppercase tracking-wider text-gray-200">
                          Google Drive Sync Connection {uploadMode === 'local' && "(Optional)"}
                        </span>
                      </div>
                      {user && accessToken ? (
                        <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 text-[9px] font-mono rounded font-bold uppercase tracking-wider">
                          Connected
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 bg-gray-900 text-gray-500 text-[9px] font-mono rounded font-bold uppercase tracking-wider">
                          Offline
                        </span>
                      )}
                    </div>

                    <div className="mt-3">
                      {!user || !accessToken ? (
                        <div className="space-y-3">
                          <p className="text-[11px] text-gray-400 leading-relaxed">
                            Connect your Google account to sync newly uploaded images to your cloud Google Drive storage container automatically.
                          </p>
                          {googleError && (
                            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center gap-2 text-rose-300 text-xs">
                              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                              <span>{googleError}</span>
                            </div>
                          )}
                          <button
                            onClick={handleGoogleConnect}
                            disabled={isGoogleLoading}
                            className="gsi-material-button w-full sm:w-auto cursor-pointer"
                          >
                            <div className="gsi-material-button-state"></div>
                            <div className="gsi-material-button-content-wrapper">
                              <div className="gsi-material-button-icon">
                                <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" style={{ display: "block" }}>
                                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                                  <path fill="none" d="M0 0h48v48H0z"></path>
                                </svg>
                              </div>
                              <span className="gsi-material-button-contents font-mono font-bold text-xs">
                                {isGoogleLoading ? "Connecting to Google..." : "Connect Google Drive"}
                              </span>
                            </div>
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between p-3 rounded-lg bg-gray-950 border border-gray-900">
                          <div className="flex items-center gap-2">
                            {user.photoURL ? (
                              <img src={user.photoURL} alt="Profile" className="w-6 h-6 rounded-full" />
                            ) : (
                              <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-xs text-white">
                                {user.displayName?.charAt(0) || "U"}
                              </div>
                            )}
                            <div className="text-left">
                              <span className="text-xs text-gray-200 font-bold block">{user.displayName}</span>
                              <span className="text-[10px] text-gray-500 font-mono block">{user.email}</span>
                            </div>
                          </div>
                          <button
                            onClick={handleLogout}
                            className="flex items-center gap-1.5 px-2.5 py-1 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-[10px] text-red-400 rounded-md transition-colors font-mono font-bold cursor-pointer"
                          >
                            <LogOut className="w-3 h-3" />
                            Disconnect
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* DRAG AND DROP ZONE */}
                  <div className="space-y-3 text-left">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-gray-400">
                        Showcase Media Pipeline
                      </span>
                    </div>

                    {/* Mode Toggle Selector */}
                    <div className="flex bg-gray-950 p-1 rounded-xl border border-gray-900">
                      <button
                        type="button"
                        onClick={() => {
                          setUploadMode("local");
                          setUploadStatus("idle");
                        }}
                        className={`flex-1 py-1.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                          uploadMode === "local"
                            ? "bg-blue-600 text-white shadow-lg"
                            : "text-gray-400 hover:text-white"
                        }`}
                      >
                        Direct Local File
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setUploadMode("drive");
                          setUploadStatus("idle");
                        }}
                        className={`flex-1 py-1.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                          uploadMode === "drive"
                            ? "bg-blue-600 text-white shadow-lg"
                            : "text-gray-400 hover:text-white"
                        }`}
                      >
                        Google Drive Sync
                      </button>
                    </div>

                    <div
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      onClick={() => {
                        if (fileInputRef.current) {
                          if (uploadMode === "local" || (user && accessToken)) {
                            fileInputRef.current.click();
                          }
                        }
                      }}
                      className={`relative rounded-2xl border-2 border-dashed p-8 text-center transition-all duration-300 flex flex-col items-center justify-center min-h-[180px] cursor-pointer ${
                        uploadMode === "drive" && (!user || !accessToken)
                          ? "border-gray-800 bg-gray-950/20 cursor-not-allowed opacity-60"
                          : isDragging
                          ? "border-blue-500 bg-blue-500/5 shadow-[0_0_15px_rgba(59,130,246,0.15)] scale-[1.01]"
                          : "border-gray-850 bg-gray-950/40 hover:border-gray-700 hover:bg-gray-950/60"
                      }`}
                    >
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileSelect}
                        accept="image/*"
                        className="hidden"
                        disabled={uploadMode === "drive" && (!user || !accessToken)}
                      />

                      {uploadStatus === "idle" && (
                        <div className="space-y-3">
                          <div className="w-12 h-12 rounded-xl bg-gray-950 border border-gray-850 flex items-center justify-center text-gray-400 mx-auto group-hover:text-blue-400 transition-colors">
                            <CloudUpload className="w-6 h-6" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-gray-200">
                              {uploadMode === "drive" && (!user || !accessToken) 
                                ? "Please connect Google Drive above first" 
                                : "Drag & Drop Image or Click to Select File"}
                            </p>
                            <p className="text-[10px] text-gray-400 mt-1">
                              Supports JPG, PNG, WEBP. {uploadMode === "drive" ? "Stored and synced to your Google Drive folder." : "Processed directly and saved inside local sandbox sandbox."}
                            </p>
                          </div>
                        </div>
                      )}

                      {uploadStatus === "uploading" && (
                        <div className="w-full space-y-4 max-w-xs">
                          <Loader2 className="w-8 h-8 text-blue-500 animate-spin mx-auto" />
                          <div className="space-y-1.5">
                            <div className="flex justify-between text-[10px] font-mono font-bold uppercase text-gray-400">
                              <span>{uploadMode === "drive" ? "Uploading to Google Drive..." : "Processing Local Image..."}</span>
                              <span>{uploadProgress}%</span>
                            </div>
                            <div className="w-full h-1.5 bg-gray-950 rounded-full overflow-hidden border border-gray-900">
                              <div
                                className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-300"
                                style={{ width: `${uploadProgress}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {uploadStatus === "success" && (
                        <div className="space-y-3">
                          <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 mx-auto">
                            <Check className="w-5 h-5 animate-bounce" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-emerald-400 uppercase tracking-wide">
                              Showcase Image Synced Successfully!
                            </p>
                            <p className="text-[10px] text-gray-400 mt-1">
                              File stored in {uploadMode === "drive" ? "Drive" : "Local Sandbox"} and injected as Homepage Showcase Portrait.
                            </p>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setUploadStatus("idle");
                            }}
                            className="px-3 py-1 bg-gray-950 hover:bg-gray-900 border border-gray-850 text-[10px] font-mono text-gray-300 rounded-md transition-colors"
                          >
                            Upload Another
                          </button>
                        </div>
                      )}

                      {uploadStatus === "error" && (
                        <div className="space-y-3">
                          <div className="w-12 h-12 rounded-full bg-rose-500/10 border border-rose-500/25 flex items-center justify-center text-rose-400 mx-auto">
                            <AlertCircle className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-rose-400 uppercase tracking-wide">
                              Pipeline Error
                            </p>
                            <p className="text-[10px] text-gray-400 mt-1 max-w-xs">
                              {errorMessage}
                            </p>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setUploadStatus("idle");
                            }}
                            className="px-3 py-1 bg-gray-950 hover:bg-gray-900 border border-gray-850 text-[10px] font-mono text-gray-300 rounded-md transition-colors"
                          >
                            Retry Upload
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* GALLERY & SHOWCASE SELECTION */}
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-gray-400">
                        Portfolio Image Showcase Cabinet
                      </span>
                      {currentImage && (
                        <button
                          onClick={onResetImage}
                          className="text-[10px] font-mono text-rose-400 hover:text-rose-300 hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <RefreshCw className="w-3 h-3" />
                          Restore Default Portrait
                        </button>
                      )}
                    </div>

                    {uploadedFiles.length === 0 ? (
                      <div className="p-6 text-center rounded-xl bg-gray-950/20 border border-gray-900 text-[11px] text-gray-500 italic">
                        No custom Drive images loaded yet. Upload your first picture above!
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {uploadedFiles.map((img) => {
                          const isCurrentlySelected = currentImage === img.base64;
                          return (
                            <div
                              key={img.id}
                              className={`relative rounded-xl border p-2 overflow-hidden transition-all duration-300 flex flex-col gap-2 ${
                                isCurrentlySelected
                                  ? "border-blue-500/80 bg-blue-500/5 shadow-[0_0_10px_rgba(59,130,246,0.1)]"
                                  : "border-gray-850 bg-gray-950/60 hover:border-gray-700"
                              }`}
                            >
                              {/* Image Preview Thumbnail */}
                              <div className="relative h-24 rounded-lg overflow-hidden bg-black">
                                <img
                                  src={img.base64}
                                  alt={img.name}
                                  className="w-full h-full object-cover object-top"
                                />
                                {isCurrentlySelected && (
                                  <div className="absolute inset-0 bg-blue-600/10 flex items-center justify-center backdrop-blur-[1px]">
                                    <span className="px-2 py-0.5 bg-blue-500 text-white text-[8px] font-mono rounded-full font-bold uppercase tracking-widest">
                                      Active
                                    </span>
                                  </div>
                                )}
                              </div>

                              {/* Title / Info */}
                              <span className="text-[10px] text-gray-400 truncate px-1 font-mono" title={img.name}>
                                {img.name}
                              </span>

                              {/* Actions */}
                              <div className="flex items-center justify-between gap-1.5 pt-1 border-t border-gray-900 mt-auto">
                                <button
                                  onClick={() => onImageUploaded(img.base64)}
                                  className={`flex-1 py-1 rounded text-[9px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                                    isCurrentlySelected
                                      ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                                      : "bg-gray-950 hover:bg-gray-900 text-gray-300 border border-gray-850"
                                  }`}
                                >
                                  {isCurrentlySelected ? "Live" : "Activate"}
                                </button>
                                <button
                                  onClick={() => removeImageItem(img.id)}
                                  className="p-1 text-gray-500 hover:text-rose-400 bg-gray-950 hover:bg-gray-900 border border-gray-850 rounded transition-colors cursor-pointer"
                                  title="Delete from list"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Showcase Guidelines Info */}
                  <div className="p-3.5 bg-gray-950 border border-gray-900 rounded-xl space-y-1 text-[10px] text-gray-400 leading-relaxed font-sans">
                    <span className="text-gray-200 font-bold font-mono block uppercase tracking-wider text-[11px] mb-1">
                      ⚠️ Administrative Information
                    </span>
                    <p>
                      Images uploaded to this console are synced directly to your configured Google Drive.
                    </p>
                    <p>
                      The active image overrides the primary portrait inside the Homepage Browser Mockup, giving partners a real-time preview of your dynamic profile customization capabilities.
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
