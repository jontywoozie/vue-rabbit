import httpInstance from '@/utils/axiosInstance'

export const userLoginAPI = (account, password) => {
  return httpInstance({
    url: '/login',
    method: 'post',
    data: {
      account: account,
      password: password
    }
  })
}
