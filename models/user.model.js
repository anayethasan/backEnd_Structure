const {default: mongoose} = require('mongoose');

const userSchema = mongoose.Schema({
    id:{
        type: String,
        require: true
    },
     name:{
        type: String,
        require: true
    },
     age:{
        type: Number,
        require: true
    },
    joinDate:{
        type: Number,
        default: Date.now
    }
});

module.exports = mongoose.model("user", userSchema);
