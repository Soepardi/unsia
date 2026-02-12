const Report = require('../models/Report');
const User = require('../models/User');

exports.createReport = async (req, res) => {
    try {
        const { title, description, category, location } = req.body;
        const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

        const report = await Report.create({
            reporter_id: req.userId,
            title,
            description,
            category,
            location,
            image_url: imageUrl,
            status: 'Reported'
        });

        res.status(201).json({ message: 'Report submitted successfully.', report });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error submitting report.' });
    }
};

exports.getMyReports = async (req, res) => {
    try {
        const reports = await Report.findAll({
            where: { reporter_id: req.userId },
            order: [['createdAt', 'DESC']]
        });
        res.json(reports);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error retrieving your reports.' });
    }
};

exports.getAllReports = async (req, res) => {
    try {
        const reports = await Report.findAll({
            include: [{ model: User, attributes: ['username', 'role'] }],
            order: [['createdAt', 'DESC']]
        });
        res.json(reports);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error retrieving all reports.' });
    }
};

exports.updateReportStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const resolutionImageUrl = req.file ? `/uploads/${req.file.filename}` : null;

        const report = await Report.findByPk(id);
        if (!report) {
            return res.status(404).json({ message: 'Report not found.' });
        }

        report.status = status;

        // If status is Resolved, save resolution proof and resolver info
        if (status === 'Resolved') {
            if (resolutionImageUrl) {
                report.resolution_image_url = resolutionImageUrl;
            }
            report.resolved_at = new Date();
            report.resolved_by = req.userId;
        }

        await report.save();

        res.json({ message: 'Report status updated.', report });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error updating report status.' });
    }
};
