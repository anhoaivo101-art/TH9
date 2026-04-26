// Dữ liệu mẫu (Database giả lập)
let students = [
    { id: 1, name: "Nguyen Van A", email: "a@gmail.com", age: 20, class: "CNTT1", isDeleted: false },
    { id: 2, name: "Tran Thi B", email: "b@gmail.com", age: 21, class: "CNTT2", isDeleted: false }
];

exports.getAll = (req, res) => {
    // Chỉ lấy những sinh viên chưa bị xóa
    const activeStudents = students.filter(s => !s.isDeleted);
    res.json({
        total: activeStudents.length,
        data: activeStudents
    });
};

exports.getStats = (req, res) => {
    const active = students.filter(s => !s.isDeleted).length;
    const deleted = students.filter(s => s.isDeleted).length;
    res.json({
        total: students.length,
        active: active,
        deleted: deleted
    });
};

exports.getClassStats = (req, res) => {
    const stats = {};
    students.filter(s => !s.isDeleted).forEach(s => {
        stats[s.class] = (stats[s.class] || 0) + 1;
    });
    res.json(stats);
};

exports.getOne = (req, res) => {
    const student = students.find(s => s.id == req.params.id);
    if (!student) return res.status(404).json({ msg: "Không tìm thấy" });
    res.json(student);
};

exports.create = (req, res) => {
    const newStudent = { ...req.body, id: Date.now(), isDeleted: false };
    students.push(newStudent);
    res.status(201).json(newStudent);
};

exports.update = (req, res) => {
    res.json({ msg: "Cập nhật thành công" });
};

exports.deleteSoft = (req, res) => {
    const student = students.find(s => s.id == req.params.id);
    if (student) student.isDeleted = true;
    res.json({ msg: "Đã xóa tạm thời" });
};
