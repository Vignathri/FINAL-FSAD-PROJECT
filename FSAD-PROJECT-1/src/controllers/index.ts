class IndexController {
    getIndex(req, res) {
        res.send("Welcome to the FSAD Project!");
    }

    postIndex(req, res) {
        const data = req.body;
        // Handle the data received from the client
        res.send("Data received successfully!");
    }
}

export default IndexController;