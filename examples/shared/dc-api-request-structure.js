const credential = await navigator.credentials.get({
  digital: {
    requests: [
      {
        protocol: "<protocol identifier>",
        data: {
          // presentation request, as specified by the selected profile
        }
      }
    ]
  }
});
