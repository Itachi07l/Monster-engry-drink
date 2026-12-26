const mongose = require('mongoose');
const C = new mongose.Schema({
    
    image: {
        type: String,
        required: true
    },
    user:{
        type: mongose.Schema.Types.ObjectId,
        ref: 'User',
    }
});

module.exports = mongose.model('CustomTshirt', C);