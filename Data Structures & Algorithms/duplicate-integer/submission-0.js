class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
       const unique = []
       for(let num of nums){
        if(unique.includes(num)){
            return true
        }else{
            unique.push(num)
        }
       }

       return false
    }
}
