function removeDuplicates2(arr){
    return arr.filter((item,index) => arr.indexOf(item) === index )
}
module.exports = removeDuplicates2