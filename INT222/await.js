async function myLogic() {
    await new Promise((resolve,reject) => 
        setTimeout(()=>{
            console.log('Logic executed');
            resolve();
        }, 1000));
}
async function main() {
    console.log('Start');
    await myLogic();
    console.log('End');
}
main();