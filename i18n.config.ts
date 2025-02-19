export default defineI18nConfig(() => ({
  legacy: false,
  locale: 'en',
  messages: {
    en: {
      auth: {
        logout: 'Logout',
        titles: {
          login: 'Welcome Back',
          register: 'Create Account',
        },
        subtitles: {
          login: 'Sign in to continue to your account',
          register: 'Sign up to get started',
        },
        form: {
          email: {
            label: 'Email',
            errors: {
              required: 'Email is required',
              invalid: 'Invalid email format',
            },
          },
          username: {
            label: 'Username',
            errors: {
              required: 'Username is required',
              tooShort: ' Username must be at least 3 characters long',
            },
          },
          password: {
            label: 'Password',
            errors: {
              required: 'Password is required',
              tooShort: 'Password must be at least 6 characters',
            },
          },
          confirmPassword: {
            label: 'Confirm Password',
            errors: {
              required: 'Please confirm your password',
              mismatch: 'Passwords do not match',
            },
          },
          buttons: {
            login: 'Sign In',
            register: 'Create Account',
            signingIn: 'Signing in...',
            creating: 'Creating account...',
          },
          error: 'Something went wrong',
          toggles: {
            noAccount: "Don't have an account?",
            hasAccount: 'Already have an account?',
            signUp: 'Sign up',
            signIn: 'Sign in',
          },
          policies: {
            terms: {
              label: 'I accept the ',
              link: 'Terms and Conditions',
            },
            privacy: {
              label: 'I agree to the ',
              link: 'Privacy Policy',
            },
            cookies: {
              label: 'I accept the ',
              link: 'Cookies Policy',
            },
            errors: {
              required: 'You must accept all policies to continue',
            },
          },
        },
      },
      settings: {
        profile: {
          anonymous: 'Anonymous',
          changeUsername: 'Change username',
          newDisplayName: 'New display name',
          save: 'Save',
        },
        menu: {
          myOffers: 'My offers',
          friends: 'Friends',
          defaultLocation: 'Default Location',
          locationNotSet: 'Not set',
          logout: 'Logout',
          deleteAccount: 'Delete Account',
          language: 'Language',
        },
        modals: {
          changeName: {
            title: 'Change username',
            timeLimit: '{hours}h {minutes}m',
          },
          location: {
            title: 'Set default location',
          },
          deleteAccount: {
            title: 'Delete account',
            confirmText: 'Type your email to confirm account deletion:',
            emailPlaceholder: 'Your email',
            deleteButton: 'Delete Account',
          },
        },
        notifications: {
          profilePicture: {
            success: 'Profile picture updated successfully',
            error: 'Failed to update profile picture',
          },
          displayName: {
            success: 'Display name updated successfully',
            error: 'Failed to update display name',
            limitReached: 'Name change limit reached',
          },
          location: {
            success: 'Default location updated',
            error: 'Failed to update default location',
          },
          logout: {
            error: 'Failed to sign out',
          },
          deleteAccount: {
            success: 'Account deleted successfully',
            error: 'Failed to delete account',
          },
        },
      },
      categories: {
        skillExchange: 'Skill Exchange',
        communitySupport: 'Community Support',
        socialActivities: 'Social Activities',
        educationMentoring: 'Education & Mentoring',
        healthWellness: 'Health & Wellness',
        creativeCollaboration: 'Creative Collaboration',
        sportsRecreation: 'Sports & Recreation',
        professionalNetworking: 'Professional Networking',
        culturalExchange: 'Cultural Exchange',
        volunteerOpportunities: 'Volunteer Opportunities',
      },
      time: {
        hours: '0 hours | 1 hour | {n} hours',
        days: '0 days | 1 day | {n} days',
      },
      participants: {
        count: '0 people | 1 person | {n} people',
      },
      chat: {
        loading: {
          chats: 'Loading chats...',
          messages: 'Loading...',
        },
        empty: {
          chats: 'No chats yet',
          messages: 'No messages yet. Start the conversation!',
        },
        input: {
          placeholder: 'Type message...',
        },
      },
      radius: {
        display: {
          infinity: '🌍',
          km: '{value} km',
        },
        options: {
          '1': '1 km',
          '5': '5 km',
          '10': '10 km',
          '20': '20 km',
          '50': '50 km',
          '100': '100 km',
          '200': '200 km',
          '400': '400 km',
          infinity: '🌍',
        },
      },
    },
    pl: {
      auth: {
        logout: 'Wyloguj',
        titles: {
          login: 'Witaj ponownie',
          register: 'Utwórz konto',
        },
        subtitles: {
          login: 'Zaloguj się, aby kontynuować',
          register: 'Zarejestruj się, aby rozpocząć',
        },
        form: {
          email: {
            label: 'Email',
            errors: {
              required: 'Email jest wymagany',
              invalid: 'Nieprawidłowy format emaila',
            },
          },
          username: {
            label: 'Nazwa użytkownika',
            errors: {
              required: 'Nazwa użytkownika jest wymagana',
              tooShort: 'Nazwa użytkownika musi mieć minimum 3 znaki',
            },
          },
          password: {
            label: 'Hasło',
            errors: {
              required: 'Hasło jest wymagane',
              tooShort: 'Hasło musi mieć co najmniej 6 znaków',
            },
          },
          confirmPassword: {
            label: 'Potwierdź hasło',
            errors: {
              required: 'Proszę potwierdzić hasło',
              mismatch: 'Hasła nie są takie same',
            },
          },
          buttons: {
            login: 'Zaloguj się',
            register: 'Utwórz konto',
            signingIn: 'Logowanie...',
            creating: 'Tworzenie konta...',
          },
          error: 'Coś poszło nie tak',
          toggles: {
            noAccount: 'Nie masz konta?',
            hasAccount: 'Masz już konto?',
            signUp: 'Zarejestruj się',
            signIn: 'Zaloguj się',
          },
          policies: {
            terms: {
              label: 'I accept the ',
              link: 'Terms and Conditions',
            },
            privacy: {
              label: 'I agree to the ',
              link: 'Privacy Policy',
            },
            cookies: {
              label: 'I accept the ',
              link: 'Cookies Policy',
            },
            errors: {
              required: 'You must accept all policies to continue',
            },
          },
        },
      },
      settings: {
        profile: {
          anonymous: 'Anonimowy',
          changeUsername: 'Zmień nazwę użytkownika',
          newDisplayName: 'Nowa nazwa wyświetlana',
          save: 'Zapisz',
        },
        menu: {
          myOffers: 'Moje oferty',
          friends: 'Znajomi',
          defaultLocation: 'Domyślna lokalizacja',
          locationNotSet: 'Nie ustawiono',
          logout: 'Wyloguj',
          deleteAccount: 'Usuń konto',
          language: 'Język',
        },
        modals: {
          changeName: {
            title: 'Zmień nazwę użytkownika',
            timeLimit: '{hours}g {minutes}m',
          },
          location: {
            title: 'Ustaw domyślną lokalizację',
          },
          deleteAccount: {
            title: 'Usuń konto',
            confirmText: 'Wpisz swój email, aby potwierdzić usunięcie konta:',
            emailPlaceholder: 'Twój email',
            deleteButton: 'Usuń konto',
          },
        },
        notifications: {
          profilePicture: {
            success: 'Zdjęcie profilowe zostało zaktualizowane',
            error: 'Nie udało się zaktualizować zdjęcia profilowego',
          },
          displayName: {
            success: 'Nazwa wyświetlana została zaktualizowana',
            error: 'Nie udało się zaktualizować nazwy wyświetlanej',
            limitReached: 'Osiągnięto limit zmian nazwy',
          },
          location: {
            success: 'Zaktualizowano domyślną lokalizację',
            error: 'Nie udało się zaktualizować domyślnej lokalizacji',
          },
          logout: {
            error: 'Nie udało się wylogować',
          },
          deleteAccount: {
            success: 'Konto zostało usunięte',
            error: 'Nie udało się usunąć konta',
          },
        },
      },
      categories: {
        skillExchange: 'Wymiana Umiejętności',
        communitySupport: 'Wsparcie Społeczności',
        socialActivities: 'Aktywności Społeczne',
        educationMentoring: 'Edukacja i Mentoring',
        healthWellness: 'Zdrowie i Dobre Samopoczucie',
        creativeCollaboration: 'Współpraca Kreatywna',
        sportsRecreation: 'Sport i Rekreacja',
        professionalNetworking: 'Networking Zawodowy',
        culturalExchange: 'Wymiana Kulturowa',
        volunteerOpportunities: 'Możliwości Wolontariatu',
      },
      time: {
        hours: '0 godzin | 1 godzina | {n} godziny | {n} godzin',
        days: '0 dni | 1 dzień | {n} dni | {n} dni',
      },
      participants: {
        count: '0 osób | 1 osoba | {n} osoby | {n} osób',
      },
      chat: {
        loading: {
          chats: 'Ładowanie czatów...',
          messages: 'Ładowanie...',
        },
        empty: {
          chats: 'Brak czatów',
          messages: 'Brak wiadomości. Rozpocznij konwersację!',
        },
        input: {
          placeholder: 'Wpisz wiadomość...',
        },
      },
      radius: {
        display: {
          infinity: '🌍',
          km: '{value} km',
        },
        options: {
          '1': '1 km',
          '5': '5 km',
          '10': '10 km',
          '20': '20 km',
          '50': '50 km',
          '100': '100 km',
          '200': '200 km',
          '400': '400 km',
          infinity: '🌍',
        },
      },
    },
  },
}));
