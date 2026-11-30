import { defineStore } from 'pinia'
import { userLoginAPI } from '@/api/user';
import { ref } from 'vue'
export const useUserStore = defineStore('user', () => {
  let userdata = ref({})
  const getUserData = async (account, password) => {
    const res = (await userLoginAPI(account, password)).data
    userdata.value = res.result
    console.log(userdata.value)
  }
  const clearUserData = () => {
    userdata.value = {}
  }
  return { userdata, getUserData, clearUserData }
},
  {
    persist: true,
  },)
