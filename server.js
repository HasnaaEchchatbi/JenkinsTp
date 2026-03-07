const express = require('express');
const app = express();
const port = 3000;

// Route pour l'addition : http://localhost:3000/add/5/3
app.get('/add/:a/:b', (req, res) => {
    const res_add = parseInt(req.params.a) + parseInt(req.params.b);
    res.status(200).json({ result: res_add });
});

// Route pour la division : http://localhost:3000/divide/10/2
app.get('/divide/:a/:b', (req, res) => {
    if(req.params.b == 0) return res.status(400).json({ error: "Division by zero" });
    const res_div = parseInt(req.params.a) / parseInt(req.params.b);
    res.status(200).json({ result: res_div });
});
if (require.main === module) {
    app.listen(port, () => {
        console.log(`Calculatrice de hasnaa démarrée sur http://localhost:${port}`);
    });
}

module.exports = app;

// Test final
// Test final
// Test final12
