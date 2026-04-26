exports.login = (req, res) => {
    const { username, password } = req.body;
    if (username === 'admin' && password === '123456') {
        req.session.user = { username: 'admin' };
        return res.json({ msg: "Login success" });
    }
    res.status(401).json({ msg: "Login failed" });
};

exports.logout = (req, res) => {
    req.session.destroy();
    res.json({ msg: "Logged out" });
};
