import express from 'express';

const app = express();

const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send('Welcome to the server!');
})

app.listen(port, () => {
    console.log(`Server started on port http://localhost:${port}`);
})
