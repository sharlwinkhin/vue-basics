<script setup>
import { ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage' // note: this is Google's firebase library
import { storage } from '../firebase/firebase' // this is our local firebase folder in which storage function is exported

</script>

<script>
    export default { 
        data() {
            return {
                
            }
        },
        methods: {
            async upload() {
                // const fileRef = storageRef(storage, `uploads/${file.name}`)
                const file = event.target.files[0]
                const fileRef = storageRef(storage, `uploads/${file.name}`)
                await uploadBytes(fileRef, file)
                const url = await getDownloadURL(fileRef)
                alert(`File uploaded: ${url}`)
            
            }
        }
    }
</script>
<template>
  <div>
    <h1>Welcome to Vue + Firebase</h1>
    <input type="file" @change="upload" />
  </div>
</template>