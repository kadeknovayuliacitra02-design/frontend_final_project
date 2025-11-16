<template>
    <div class="d-flex justify-content-center">
        <div class="container-md card m-5 p-3 mt-1" style=" height: 365px; width: 728px;">
            <p>Change Password</p>
            <div class="mt-3">
                 <BaseInput type="text" identity="oldpassword" placeholder="enter your oldpassword" label="Old Password">
                    </BaseInput>
                <div class="position-absolute" style="left: 675px; top:102px ;">
                      <i class="fa-solid fa-eye"></i>
                </div>
            </div>
            <div class="mt-3">
                <div class="d-flex align-items-center row">
                 <BaseInput type="text" identity="newpassword" placeholder="enter your new password" label="New Password">
                    </BaseInput>
                <div class="position-absolute" style="left: 665px; top:180px ;">
                      <i class="fa-solid fa-eye"></i>
                </div>
                </div>
            </div>
            <div class="mt-3">
                <div class=" align-items-center justify-content-between row">
                     <BaseInput type="text" identity="konfirmationpassword" placeholder="konfirmation password" label="Konfirmation Password">
                    </BaseInput>
                <div class="position-absolute" style="left: 665px; top: 257px;">
                      <i class="fa-solid fa-eye"></i>
                </div>
                </div>
            </div>
            <button type="button" class="btn btn-primary mt-2 col-12 text-right" style="color: white; width: 115px; margin-left: 580px;">Save Change</button>
                
        </div></div>
        
</template>

<script setup>
import BaseInput from '../ui/BaseInput.vue';


</script>