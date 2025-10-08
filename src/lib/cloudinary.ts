import { v2 as cloudinary } from "cloudinary";

// Si CLOUDINARY_URL est défini, Cloudinary se configure tout seul.
// On force juste le HTTPS.
cloudinary.config({ secure: true });

export { cloudinary };