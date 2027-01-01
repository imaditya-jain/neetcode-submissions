class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        if(!nums) return [];

        const seen = new Map();

        for(let i = 0; i < nums.length; i++){
            let compliment = target - nums[i]

            if(seen.has(compliment)){
                return([seen.get(compliment), i])
            }else{
                seen.set(nums[i], i)
            }
        }
        return []
    }
}