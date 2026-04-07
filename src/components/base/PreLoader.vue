<template>
  <div class="loader mx-auto" ></div>
</template>
<style scopped>
/* HTML: <div class="loader"></div> */
.loader {
  width: 10px;
  aspect-ratio: 1;
  border-radius: 50%;
  animation: l5 1s infinite linear alternate;
}
@keyframes l5 {
  0% {
    box-shadow:
      20px 0 #2b7fff,
      -20px 0 #0002;
    background: #2b7fff;
  }
  33% {
    box-shadow:
      20px 0 #2b7fff,
      -20px 0 #0002;
    background: #0002;
  }
  66% {
    box-shadow:
      20px 0 #0002,
      -20px 0 #2b7fff;
    background: #0002;
  }
  100% {
    box-shadow:
      20px 0 #0002,
      -20px 0 #2b7fff;
    background: #2b7fff;
  }
}
</style>
