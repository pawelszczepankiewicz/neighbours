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
        noMessages: 'No messages yet',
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
      offers: {
        myOffers: 'Moje oferty',
        limits: {
          remaining: 'You have {count} offer | You have {count} offers',
          checking: 'Checking availability',
          error: 'You can only have up to 3 active offers at a time',
        },
        form: {
          fields: {
            title: {
              label: 'Title',
              placeholder: 'Enter title',
              error: 'Title must be at least 3 characters long',
            },
            description: {
              label: 'Description',
              placeholder: 'Enter description',
              error: 'Description must be at least 3 characters long',
            },
            location: {
              label: 'Location',
              error: 'Please select a location',
            },
            category: {
              label: 'Category',
              placeholder: 'Select a category',
            },
            duration: {
              label: 'Duration',
              placeholder: 'Choose duration',
            },
            participants: {
              label: 'Number of participants',
              placeholder: 'Choose how many participants',
            },
          },
          submit: 'Add Offer',
          errors: {
            title: {
              minLength: 'Title must be at least 3 characters long',
            },
            description: {
              minLength: 'Description must be at least 3 characters long',
            },
            location: {
              required: 'Please select a location',
            },
            limit: 'You can only have up to 3 active offers at a time',
            submission: 'Failed to add offer',
          },
          success: {
            created: 'Operation successful!',
          },
        },
        card: {
          seeMore: 'See more',
          selectLocation: 'select a location',
          noResult: 'No results',
          noActivities: 'No activities added',
          sureDelete: 'Are you sure you want to delete this offer?',
          sureDeleteUndone: 'This action cannot be undone.',
          deleteOffer: 'Delete',
          deletingOffer: 'Deleting',
          offerArchivedSuccess: 'Offer archived successfully',
          offerArchivedError: 'Error archiving offer',
          expired: 'Expired',
          timeLeft: 'Time left',
          timeNotSet: 'Time not set',
        },
        edit: {
          title: 'Edit Offer',
          form: {
            fields: {
              title: {
                label: 'Title',
                error: 'Title is required',
              },
              description: {
                label: 'Description',
                error: 'Description is required',
              },
              location: {
                label: 'Location',
                error: 'Please select a location',
              },
              category: {
                label: 'Category',
                placeholder: 'Select a category',
              },
              duration: {
                label: 'Duration',
                placeholder: 'Choose duration',
              },
              participants: {
                label: 'Number of participants',
                placeholder: 'Choose how many participants',
              },
            },
            buttons: {
              update: 'Update Offer',
              cancel: 'Cancel',
            },
          },
          notifications: {
            notFound: 'Offer not found',
            loadError: 'Error loading offer data',
            updateSuccess: 'Offer updated successfully!',
            updateError: 'Error updating offer',
          },
        },
        rating: {
          previousRatings: 'Previous Ratings',
          submitRating: 'Submit Rating',
          submittingRating: 'Submitting Rating...',
          ratingSubmitedSucces: 'Rating submitted successfully',
          ratingSubmitedError: 'Failed to submit rating',
        },
        search: 'Search...',
      },
      friends: {
        title: 'My Friends',
        search: {
          placeholder: 'Search friends...',
        },
        loading: 'Loading friends...',
        empty: {
          message: "You haven't added any friends yet",
          button: 'Find Friends',
        },
        actions: {
          message: 'Message',
          remove: 'Remove',
        },
        modal: {
          remove: {
            title: 'Remove Friend',
            confirmation:
              'Are you sure you want to remove <strong>{name}</strong> from your friends list?',
            buttons: {
              cancel: 'Cancel',
              confirm: 'Remove Friend',
            },
          },
        },
        notifications: {
          fetchError: 'Failed to fetch friends',
          removeError: 'Error removing friend',
          defaultName: 'Anonymous',
        },
        modals: {
          request: {
            title: 'Friend Request',
            confirmAdd:
              'Are you sure you want to add <strong>{name}</strong> to your friends list?',
            confirmRemove:
              'Are you sure you want to remove <strong>{name}</strong> from your friends list?',
            buttons: {
              cancel: 'Cancel',
              add: 'Add Friend',
              remove: 'Remove Friend',
            },
          },
        },
        defaultName: 'Anonymous',
        error: 'Error toggling friend status',
      },
      location: {
        search: 'Search location...',
      },
      social: {
        brand: {
          name: 'Neighbours',
          slogan: 'Find your buddy for everything!',
        },
        auth: {
          google: {
            button: 'Sign in with Google',
            error: 'Error signing in with Google',
            loading: 'Signing in...',
          },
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
        noMessages: 'Brak wiadomości',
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
      offers: {
        myOffers: 'Moje oferty',
        limits: {
          remaining:
            'Masz {count} ofertę | Masz {count} oferty | Masz {count} ofert',
          checking: 'Sprawdzanie dostępności',
          error: 'Możesz mieć maksymalnie 3 aktywne oferty',
        },
        form: {
          fields: {
            title: {
              label: 'Tytuł',
              placeholder: 'Wprowadź tytuł',
              error: 'Tytuł musi mieć co najmniej 3 znaki',
            },
            description: {
              label: 'Opis',
              placeholder: 'Wprowadź opis',
              error: 'Opis musi mieć co najmniej 3 znaki',
            },
            location: {
              label: 'Lokalizacja',
              error: 'Proszę wybrać lokalizację',
            },
            category: {
              label: 'Kategoria',
              placeholder: 'Wybierz kategorię',
            },
            duration: {
              label: 'Czas trwania',
              placeholder: 'Wybierz czas trwania',
            },
            participants: {
              label: 'Liczba uczestników',
              placeholder: 'Wybierz liczbę uczestników',
            },
          },
          submit: 'Dodaj ofertę',
          errors: {
            title: {
              minLength: 'Tytuł musi mieć co najmniej 3 znaki',
            },
            description: {
              minLength: 'Opis musi mieć co najmniej 3 znaki',
            },
            location: {
              required: 'Proszę wybrać lokalizację',
            },
            limit: 'Możesz mieć maksymalnie 3 aktywne oferty',
            submission: 'Nie udało się dodać oferty',
          },
          success: {
            created: 'Operacja zakończona sukcesem!',
          },
        },
        card: {
          seeMore: 'Zobacz więcej',
          selectLocation: 'wybierz lokalizację',
          noResult: 'Brak wyników',
          noActivities: 'Brak dodanych aktywności',
          sureDelete: 'Czy na pewno chcesz usunąć tę ofertę?',
          sureDeleteUndone: 'Tej akcji nie można cofnąć.',
          deleteOffer: 'Usuń',
          deletingOffer: 'Usuwanie',
          offerArchivedSuccess: 'Oferta została zarchiwizowana',
          offerArchivedError: 'Błąd podczas archiwizacji oferty',
          expired: 'Wygasła',
          timeLeft: 'Pozostało',
          timeNotSet: 'Nie ustawiono czasu',
        },
        edit: {
          title: 'Edytuj ofertę',
          form: {
            fields: {
              title: {
                label: 'Tytuł',
                error: 'Tytuł jest wymagany',
              },
              description: {
                label: 'Opis',
                error: 'Opis jest wymagany',
              },
              location: {
                label: 'Lokalizacja',
                error: 'Proszę wybrać lokalizację',
              },
              category: {
                label: 'Kategoria',
                placeholder: 'Wybierz kategorię',
              },
              duration: {
                label: 'Czas trwania',
                placeholder: 'Wybierz czas trwania',
              },
              participants: {
                label: 'Liczba uczestników',
                placeholder: 'Wybierz liczbę uczestników',
              },
            },
            buttons: {
              update: 'Zaktualizuj ofertę',
              cancel: 'Anuluj',
            },
          },
          notifications: {
            notFound: 'Nie znaleziono oferty',
            loadError: 'Błąd podczas ładowania danych oferty',
            updateSuccess: 'Oferta została zaktualizowana!',
            updateError: 'Błąd podczas aktualizacji oferty',
          },
        },
        rating: {
          previousRatings: 'Poprzednie oceny',
          submitRating: 'Dodaj ocenę',
          submittingRating: 'Dodwanie oceny...',
          ratingSubmitedSucces: 'Pomyślnie dodano ocenę',
          ratingSubmitedError: 'Błąd przy dodawaniu oferty',
        },
        search: 'Szukaj...',
      },
      friends: {
        title: 'Moi znajomi',
        search: {
          placeholder: 'Szukaj znajomych...',
        },
        loading: 'Ładowanie znajomych...',
        empty: {
          message: 'Nie masz jeszcze żadnych znajomych',
          button: 'Znajdź znajomych',
        },
        actions: {
          message: 'Wiadomość',
          remove: 'Usuń',
        },
        modal: {
          remove: {
            title: 'Usuń znajomego',
            confirmation:
              'Czy na pewno chcesz usunąć <strong>{name}</strong> z listy znajomych?',
            buttons: {
              cancel: 'Anuluj',
              confirm: 'Usuń znajomego',
            },
          },
        },
        notifications: {
          fetchError: 'Nie udało się pobrać listy znajomych',
          removeError: 'Błąd podczas usuwania znajomego',
          defaultName: 'Anonim',
        },
        modals: {
          request: {
            title: 'Zaproszenie do znajomych',
            confirmAdd:
              'Czy na pewno chcesz dodać <strong>{name}</strong> do listy znajomych?',
            confirmRemove:
              'Czy na pewno chcesz usunąć <strong>{name}</strong> z listy znajomych?',
            buttons: {
              cancel: 'Anuluj',
              add: 'Dodaj do znajomych',
              remove: 'Usuń ze znajomych',
            },
          },
        },
        defaultName: 'Anonim',
        error: 'Błąd podczas zmiany statusu znajomego',
      },
      location: {
        search: 'Szukaj lokalizacji...',
      },
      social: {
        brand: {
          name: 'Neighbours',
          slogan: 'Znajdź kompana do wszystkiego!',
        },
        auth: {
          google: {
            button: 'Zaloguj się przez Google',
            error: 'Błąd logowania przez Google',
            loading: 'Logowanie...',
          },
        },
      },
    },
  },
}));
