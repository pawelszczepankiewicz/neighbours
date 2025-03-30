// stores/offerForm.ts
import { defineStore } from 'pinia';

// Define the form data interface
export interface OfferFormData {
  title: string;
  description: string;
  location: null | {
    lat: string | number;
    lon: string | number;
    address: {
      name: string;
      country?: string;
      country_code?: string;
    };
    display_name?: string;
    [key: string]: unknown;
  };
  category: string;
  userImg: string;
  duration: string | number;
  date: string;
  time: string;
  participants: string | number;
}

// Default initial form data
const defaultFormData: OfferFormData = {
  title: '',
  description: '',
  location: null,
  category: '',
  userImg: '',
  duration: '',
  date: '',
  time: '',
  participants: '',
};

// Define and export the store
export const useOfferFormStore = defineStore('offerForm', {
  state: () => ({
    formData: { ...defaultFormData },
  }),

  actions: {
    // Update the entire form data
    setFormData(data: Partial<OfferFormData>) {
      this.formData = { ...this.formData, ...data };
    },

    // Update location specifically
    setLocation(location: OfferFormData['location']) {
      this.formData.location = location;
    },

    // Reset form
    resetForm() {
      this.formData = { ...defaultFormData };
    },
  },
});
