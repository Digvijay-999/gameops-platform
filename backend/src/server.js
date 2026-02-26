const express = require('express');

const app = express();
const PORT=5000;

app.use(express.json());
//health route
app.get("/api/v1/health" , (req,res) => {
    res.status(200).json({
        success:true,
        message:"Backend is running successfully",
    });
});
const userRoutes = require("./routes/userRoutes");

// after middleware
app.use("/api/v1/users", userRoutes);


app.listen(PORT,()=>{
    console.log(`server running on http://localhost:${PORT}`);
});