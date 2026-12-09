const credential = await navigator.credentials.get({
  digital: {
    requests: [
      {
        protocol: "openid4vp-v1-signed",
        data: {
          request: "eyJhbGciOiJFUzI1NiIsInR5cCI6Im9hdXRoLWF1dGh6LXJlcStqd3QiLCJraWQiOiJuYXRpb25hbC1zaWduaW5nLWtleSIs..."
        }
      }
    ]
  }
});
