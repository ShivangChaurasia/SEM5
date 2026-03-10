const compressData  = FaS.readFileSync('data.gz');
zlib.gunzip(compressData, (err, decompressedBuffer) => {
    if (err) {
        console.error('Decompression failed:', err);
        return;
    }
    console.log('Decompressed data:', decompressedBuffer.toString());
});