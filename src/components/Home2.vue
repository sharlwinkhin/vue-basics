<template>
  <div>
    <h1>Welcome to Vue + Firebase</h1>
    <button @click="login">Login with Google</button>
    <a v-if="uploadOk"><router-link to="/Upload/">Upload</router-link></a> 
  </div>
</template>

<script setup>
import { loginWithGoogle } from '../firebase/auth'
// const login = async () => {
//   try {
//     await loginWithGoogle()
//     alert('Logged in!')
    
//   } catch (err) {
//     console.error(err)
//   }
// }
</script>
<script>
  export default {
    data() {
      return {
        uploadOk: false
      }
    },
    methods: {
      async login() {
          try {
            await loginWithGoogle()
            alert('Logged in!')
            this.uploadOk = true
          } catch (err) {
            console.error(err)
          }
      }
    }
  }
</script>