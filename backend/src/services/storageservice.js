const { ImageKit } = require('@imagekit/nodejs');

const client = new ImageKit({
    privateKey: process.env.PrivateKey
});

async function uploadfile(file) {
    const result = await client.files.upload({
        file,
        fileName: 'Post_' + Date.now(),
        folder: 'POST_PROJECT/instagram'
    })
    return result;
}

module.exports = { uploadfile };