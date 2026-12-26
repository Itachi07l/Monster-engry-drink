const mongose = require('mongoose');
const hiringPostSchema = new mongose.Schema({
    name: {
        type: String,
        required: true  
    },
    email: {
        type: String,
        required: true
    },
    phone: {    
        type: Number,
        required: true
    },
    image: {
        type: String,
        required: true
    },
    user:{
        type: mongose.Schema.Types.ObjectId,
        ref: 'User',
    }
});

const hiringPostModel = mongose.model('HiringPost', hiringPostSchema);
module.exports = hiringPostModel;