import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	PUBLIC_API_BASE_URL: {
		public: true,
		static: true,
		schema: (value) => value?.trim().replace(/\/+$/, '') || 'https://api.diformat.id',
		description: 'Base URL backend Rust Axum diformat.id (tanpa trailing slash)'
	},
	PUBLIC_ORDER_URL: {
		public: true,
		static: true,
		schema: (value) => value?.trim() || 'https://dashboard.diformat.id/order',
		description: 'URL form intake publik untuk pengiriman order baru'
	}
});
