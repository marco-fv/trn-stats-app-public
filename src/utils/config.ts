/* eslint-disable import/no-anonymous-default-export */
export default () => ({
	endpoint: process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT!,
  evmEndpoint: process.env.NEXT_PUBLIC_EVM_GRAPHQL_ENDPOINT!,
  evmAPIKey: process.env.NEXT_PUBLIC_EVM_API_KEY!,
});
