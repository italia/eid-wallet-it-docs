const credential = await navigator.credentials.get({
  digital: {
    requests: [
      {
        protocol: "org-iso-mdoc",
        data: {
          deviceRequest: "omd2ZXJzaW9uYzEuMGtkb2NSZXF1ZXN0c4GibGl0ZW1zUmVxdWVzdNgYWQEso2dkb2NUeXBld2V1LmV1cm9wYS5lYy5ldWRpLnBpZC4x...",
          encryptionInfo: "gmVkY2FwaaJlbm9uY2VQjzocXnstT2qcDhs9X3qcLnJyZWNpcGllbnRQdWJsaWNLZXmkAQIgASFYIDCgQkzSHClEg4otdckrN-duog2fAIk6O07uijwKr-w-Ilgg4Etl6SRW2YiLUrN5vfvVHuhp7x8PxltmWWlbbM4IFyM"
        }
      }
    ]
  }
});
