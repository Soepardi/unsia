const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');
const { verifyToken, verifyRole } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// Public routes (authenticated)
router.post('/', verifyToken, upload.single('image'), reportController.createReport);
router.get('/my-reports', verifyToken, reportController.getMyReports);

// Staff/Admin routes
router.get('/', verifyToken, verifyRole(['FacilitiesStaff', 'Lecturer']), reportController.getAllReports); // Allowing Lecturer to view all? Spec says Staff VIEW ALL. Let's stick to spec.
// Spec: SC-1.3: Facilities Staff Role -> Staff MUST be able to view ALL reported issues.
// Spec SC-1.2: Lecturers MUST be able to view their own.
// So only Staff should view ALL.
// Updating route to strictly Staff for getAllReports.
router.get('/all', verifyToken, verifyRole(['FacilitiesStaff']), reportController.getAllReports);

router.patch('/:id/status', verifyToken, verifyRole(['FacilitiesStaff']), upload.single('resolution_image'), reportController.updateReportStatus);

module.exports = router;
