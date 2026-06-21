<template>
  <div class="min-h-screen flex items-center justify-center bg-[#070a13] px-4 relative overflow-hidden">
    <!-- Glowing neon backgrounds for aesthetics -->
    <div class="absolute w-[400px] h-[400px] rounded-full bg-blue-600/10 blur-[120px] -top-20 -left-20"></div>
    <div class="absolute w-[450px] h-[450px] rounded-full bg-indigo-500/15 blur-[150px] -bottom-20 -right-20"></div>

    <div class="w-full max-w-md glass-card p-8 shadow-2xl relative z-10 border border-white/10">
      <div class="text-center mb-8">
        <h2 class="text-3xl font-extrabold tracking-tight text-white mb-2">
          Create Account
        </h2>
        <p class="text-sm text-gray-400">Join ElectroCorp and manage your smart home</p>
      </div>

      <form @submit.prevent="handleSignUp" class="space-y-6">
        <div>
          <pv-float-label>
            <pv-input-text id="username" v-model="username" class="w-full bg-slate-900/50 border-slate-700 text-white" required />
            <label for="username" class="text-gray-400">Username</label>
          </pv-float-label>
        </div>

        <div>
          <pv-float-label>
            <pv-input-text id="email" type="email" v-model="email" class="w-full bg-slate-900/50 border-slate-700 text-white" required />
            <label for="email" class="text-gray-400">Email Address</label>
          </pv-float-label>
        </div>

        <div>
          <pv-float-label>
            <pv-input-text id="password" type="password" v-model="password" class="w-full bg-slate-900/50 border-slate-700 text-white" required />
            <label for="password" class="text-gray-400">Password</label>
          </pv-float-label>
        </div>

        <div v-if="iamStore.errors.length" class="p-3 bg-red-900/30 border border-red-500/30 rounded-lg text-sm text-red-400">
          <p v-for="err in iamStore.errors" :key="err">{{ err }}</p>
        </div>

        <div>
          <pv-button type="submit" label="Register Now" icon="pi pi-user-plus" :loading="iamStore.isLoading" class="w-full btn-primary py-3 text-white font-bold" />
        </div>
      </form>

      <div class="mt-6 text-center text-sm">
        <span class="text-gray-400">Already have an account? </span>
        <router-link to="/iam/sign-in" class="text-blue-400 hover:text-blue-300 font-semibold transition-colors">
          Sign In
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useIamStore } from '../../application/iam.store';
import { SignUpCommand } from '../../domain/sign-up.command';

const router = useRouter();
const iamStore = useIamStore();

const username = ref('');
const email = ref('');
const password = ref('');

async function handleSignUp() {
  const command = new SignUpCommand(username.value, email.value, password.value);
  const success = await iamStore.signUp(command);
  if (success) {
    router.push('/iam/sign-in');
  }
}
</script>
