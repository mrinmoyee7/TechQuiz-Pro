
import path from 'path';
import multer from 'multer';

const storage = (angularProjectPath) => multer.diskStorage({
    destination: function (req, file, cb) {

        const uploadPath = path.join(angularProjectPath, 'src/assets/upload/');
        cb(null, uploadPath);
    },
    filename: function (req, file, cb) {
        let ext = path.extname(file.originalname);
        cb(null, Date.now() + ext);
    }
});

const upload = (angularProjectPath) => multer({
    storage: storage(angularProjectPath),
    fileFilter: function (req, file, callback) {
        if (
            file.mimetype == "image/png" ||
            file.mimetype == "image/jpg" ||
            file.mimetype == "image/jpeg"
        ) {
            callback(null, true);
        } else {
            console.log("Only JPG & PNG file Supported ");
            callback(null, false);
        }
    },
    limits: {
        fileSize: 1024 * 1024 * 2
    }
});

// Function to format file path for storing in the database
const formatFilePath = (filePath) => {
    return '/assets/upload/' + path.basename(filePath);
};

export { formatFilePath };

export default upload;

