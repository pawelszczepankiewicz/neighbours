export default defineI18nConfig(() => ({
  legacy: false,
  locale: 'en',
  messages: {
    en: {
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
    },
    pl: {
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
    },
  },
}));
