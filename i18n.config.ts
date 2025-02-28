export default defineI18nConfig(() => ({
  legacy: false,
  locale: 'en',
  messages: {
    en: {
      common: {
        anonymous: 'Anonymous',
        cancel: 'Cancel',
        loading: 'Loading...',
        loadMore: 'Load More',
        searching: 'Searching',
        forActivitiesAround: 'for activities around',
        noResults: 'No results',
        noRequests: 'No requests',
        nearby: 'Nearby',
        friend: 'Friend',
        archived: 'Archived',
      },
      pullToRefresh: {
        refreshing: 'Refreshing...',
        hold: 'Hold to refresh...',
        pull: 'Pull to refresh',
      },
      home: {
        searching: 'Searching',
        forActivities: 'for activities around',
        whereToLook: 'Where to look?',
        selectLocation: 'Select location in top menu',
      },
      share: {
        linkCopied: 'Link copied to clipboard!',
      },
      sort: {
        default: 'Sort',
        distance: 'By Distance',
        timeLeft: 'By Time Left',
        userScore: 'By User Rating',
        duration: 'By Duration',
      },
      filters: {
        title: 'Filters',
        categories: {
          title: 'Categories',
        },
        myOffers: {
          title: 'My Offers',
          label: 'Hide my offers',
        },
        reset: 'Reset',
        apply: 'Apply',
      },
      myRequests: {
        title: 'My requests',
        requestStatus: 'Request status',
        noRequests: "You haven't sent any requests yet",
        fetchError: 'Failed to fetch requests',
        status: {
          pending: 'Pending',
          accepted: 'Accepted',
          cancelled: 'Cancelled',
        },
        actions: {
          view: 'View Offer',
          cancel: 'Cancel Request',
        },
        cancel: {
          title: 'Cancel Request',
          message: 'Are you sure you want to cancel this request?',
          confirm: 'Cancel Request',
          canceling: 'Canceling...',
          success: 'Request canceled successfully',
          error: 'Failed to cancel request',
        },
        addUserOpinion: 'Add user opinion',
        userNotResponded: 'User did not responded',
        didNotAcceptedAnyRequests: 'You have not accepted any requests',
      },
      auth: {
        logout: 'Logout',
        forgotPassword: 'Reset password',
        resetPassword: 'Reset Password',
        resetPasswordLinkSent: 'Reset password link sent',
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
          defaultRadius: 'Default Radius',
          notifications: 'Notifications',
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
          radius: {
            title: 'Set default radius',
            save: 'Save',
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
          radius: {
            success: 'Default radius updated',
            error: 'Failed to update default radius',
          },
          enabled: 'Notifications enabled',
          disabled: 'Notifications disabled',
          enableSuccess: 'Notifications enabled successfully',
          enableError: 'Failed to enable notifications',
        },
      },
      categories: {
        all: 'All',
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
        beerAndChill: 'Beer and Chill',
        foodieGatherings: 'Foodie Meetups',
        coffeeChat: 'Coffee and Conversation',
        boardGameNight: 'Board Game Night',
        sportWatching: 'Watch Sports Together',
        nightOutDancing: 'Night Out Dancing',
        cookingTogether: 'Cooking Together',
        wineAndCheese: 'Wine and Cheese',
        hikingAdventures: 'Hiking Adventures',
        outdoorSports: 'Outdoor Sports',
        runningClub: 'Running Club',
        volleyballMatch: 'Volleyball Matches',
        picnicInThePark: 'Park Picnics',
        networkingDrinks: 'Networking Drinks',
        movieNight: 'Movie Nights',
        streetFoodTour: 'Street Food Tour',
        guitarJam: 'Guitar Jam Session',
        photographyWalk: 'Photography Walks',
        comedyNight: 'Comedy Night',
        techMeetup: 'Tech Meetup',
      },
      time: {
        hours: '0 hours | 1 hour | {n} hours',
        days: '0 days | 1 day | {n} days',
      },
      participants: {
        count: '0 people | 1 person | {n} people',
      },
      chat: {
        title: 'Chats',
        waitingForResponse: 'Waiting for response...',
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
        noComments: 'No comments',
      },
      radius: {
        title: 'Radius',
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
      offer: {
        pageTitle: 'Offer details',
        buttons: {
          requestToJoin: 'Request to join',
          cancelRequest: 'Cancel request',
        },
        modal: {
          sendRequest: 'Send Request',
          requestConfirmation:
            'Are you sure you want to send a request to join this offer?',
          cancelRequest: 'Cancel Request',
          cancelConfirmation: 'Are you sure you want to cancel your request?',
          buttons: {
            cancel: 'Cancel',
            send: 'Send Request',
            sending: 'Sending...',
            back: 'Back',
            confirmCancel: 'Cancel Request',
            canceling: 'Canceling...',
          },
          notifications: {
            requestCanceled: 'Request canceled successfully',
            cancelError: 'Failed to cancel request',
          },
        },
        notifications: {
          requestSent: 'Request sent successfully',
          requestError: 'Failed to send request',
          alreadyRequested: 'You have already requested to join this offer',
        },
      },
      offers: {
        addActivity: 'Add activity',
        noActivitiesFound: 'No activities found',
        changeRadiusOrLocation: 'change radius or location',
        whereToLook: 'Where to look?',
        selectLocationInTopMenu: 'Select location in top menu',
        searching: 'Searching',
        forActivitiesAround: 'for activities around',
        noFavsFound: 'No favorites found',
        joinRequests: {
          title: 'Join Requests',
          accept: 'Accept',
          accepting: 'Accepting...',
          acceptSuccess: 'Request accepted successfully',
          acceptError: 'Failed to accept request',
          pending: 'Pending Requests',
          accepted: 'Accepted Requests',
          statusAccepted: 'Accepted',
          cancelAcceptance: {
            title: 'Cancel Acceptance',
            message:
              'Are you sure you want to cancel this acceptance? The user will need to be accepted again to join.',
            confirm: 'Cancel Acceptance',
            cancelling: 'Cancelling...',
            success: 'Acceptance cancelled successfully',
            error: 'Failed to cancel acceptance',
          },
          remove: {
            title: 'Remove Request',
            message: 'Are you sure you want to remove this request?',
            confirm: 'Remove',
            removing: 'Removing...',
            success: 'Request removed successfully',
            error: 'Failed to remove request',
          },
          unacceptSuccess: 'Request unaccepted successfully',
          unacceptError: 'Failed to unaccept request',
          unaccept: {
            title: 'Unaccept Request',
            message: 'Are you sure you want to unaccept this request?',
            confirm: 'Unaccept',
            unaccepting: 'Unaccepting...',
          },
        },
        myOffers: 'My activities',
        limits: {
          remaining: 'Left to add: {count}',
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
            date: {
              label: 'Date',
              error: 'Please select a date',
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
            date: {
              past: 'Date cannot be in the past',
            },
            limit: 'You can only have up to 3 active offers at a time',
            submission: 'Failed to add offer',
          },
          success: 'Offer added successfully!',
        },
        card: {
          seeMore: 'See more',
          selectLocation: 'select a location',
          noResults: 'No results',
          noActivities: 'No activities added',
          sureDelete: 'Are you sure you want to delete this offer?',
          sureDeleteUndone: 'This action cannot be undone.',
          deleteOffer: 'Delete',
          deletingOffer: 'Deleting',
          offerArchivedSuccess: 'Offer archived successfully',
          offerArchivedError: 'Error archiving offer',
          expired: 'Finished',
          ongoing: 'Ongoing',
          timeLeft: 'Time left',
          timeNotSet: 'Time not set',
          duration: 'Duration',
          durationNotSet: 'Duration not set',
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
              date: {
                label: 'Date',
                placeholder: 'Choose date',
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
          addUserOpinion: 'Add user opinion',
          userDidNotRespond: 'User did not respond',
          comment: 'Comment (optional)',
          updateRating: 'Update Rating',
        },
        search: 'Search...',
      },
      favorites: {
        title: 'Favorites',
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
          add: 'Dodaj',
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
      user: {
        profile: {
          title: 'User Profile',
          notFound: 'User not found',
          error: 'Error loading user profile',
        },
        offers: {
          title: 'User Activities',
          noOffers: 'This user has not created any activities yet',
          error: 'Error loading user offers',
        },
        actions: {
          friendAdded: 'User added to friends',
          friendRemoved: 'User removed from friends',
          friendError: 'Error updating friend status',
        },
      },
    },

    pl: {
      common: {
        anonymous: 'Anonim',
        cancel: 'Anuluj',
        loading: 'Ładowanie...',
        loadMore: 'Załaduj więcej',
        searching: 'Wyszukiwanie',
        forActivitiesAround: 'aktywności w okolicy',
        noResults: 'Brak wyników',
        noRequests: 'Brak próśb',
        nearby: 'Niedaleko',
        friend: 'Znajomy',
        archived: 'Zarchiwizowane',
      },
      pullToRefresh: {
        refreshing: 'Odswieżanie...',
        hold: 'Przytrzymaj by odswieżyć...',
        pull: 'Pociągnij by odświeżyć',
      },
      home: {
        searching: 'Szukanie',
        forActivities: 'aktywności w pobliżu',
        whereToLook: 'Gdzie szukamy?',
        selectLocation: 'Wybierz lokalizację w górnym menu',
      },
      share: {
        linkCopied: 'Skopiowano link do schowka!',
      },
      sort: {
        default: 'Sortuj',
        distance: 'Odległość',
        timeLeft: 'Pozostały czas',
        userScore: 'Ocena użytkownika',
        duration: 'Czas trwania',
      },
      filters: {
        title: 'Filtry',
        categories: {
          title: 'Kategorie',
        },
        myOffers: {
          title: 'Moje oferty',
          label: 'Ukryj moje oferty',
        },
        reset: 'Resetuj',
        apply: 'Zastosuj',
      },
      myRequests: {
        title: 'Moje prośby',
        noRequests: 'Nie wysłałeś jeszcze żadnych próśb',
        fetchError: 'Nie udało się pobrać próśb',
        requestStatus: 'Status prośby',
        status: {
          pending: 'Oczekująca',
          accepted: 'Zaakceptowana',
          cancelled: 'Anulowana',
        },
        actions: {
          view: 'Zobacz ofertę',
          cancel: 'Anuluj prośbę',
        },
        cancel: {
          title: 'Anuluj prośbę',
          message: 'Czy na pewno chcesz anulować tę prośbę?',
          confirm: 'Anuluj prośbę',
          canceling: 'Anulowanie...',
          success: 'Prośba została anulowana',
          error: 'Nie udało się anulować prośby',
        },
        addUserOpinion: 'Dodaj opinie',
        userNotResponded: 'Użytkownik nie odpowiedział',
        didNotAcceptedAnyRequests: 'Nie przyjęto żadnych próśb',
      },
      auth: {
        logout: 'Wyloguj',
        resetPassword: 'Resetuj hasło',
        forgotPassword: 'Resetuj hasło',
        resetPasswordLinkSent: 'Link do resetowania hasła został wysłany',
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
              label: 'Akceptują ',
              link: 'Regulamin',
            },
            privacy: {
              label: 'Akceptują ',
              link: 'Politykę Prywatności',
            },
            cookies: {
              label: 'Akceptuję ',
              link: 'Politykę Cookies',
            },
            errors: {
              required:
                'Musisz zaakceptować wszystkie regulaminy, aby kontynuować',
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
          defaultRadius: 'Domyślny promień',
          notifications: 'Powaidomienia',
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
          radius: {
            title: 'Ustaw domyślny promień',
            save: 'Zapisz',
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
          radius: {
            success: 'Domyślny promień zaktualizowany',
            error: 'Nie udało się zaktualizować domyślnego promienia',
          },
          enabled: 'Powiadomienia włączone',
          disabled: 'Powiadomienia wyłączone',
          enableSuccess: 'Pomyślnie włączono powiadomienia',
          enableError: 'Błąd przy włączaniu powiadomienia',
        },
      },
      categories: {
        all: 'Wszystkie',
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
        beerAndChill: 'Piwko ze Znajomymi',
        foodieGatherings: 'Wspólne Podjadanie',
        coffeeChat: 'Rozmowy przy Kawie',
        boardGameNight: 'Wieczór Gier Planszowych',
        sportWatching: 'Oglądanie Sportu Razem',
        nightOutDancing: 'Nocne Szaleństwo',
        cookingTogether: 'Wspólne Gotowanie',
        wineAndCheese: 'Wino i Sery',
        hikingAdventures: 'Wycieczki Piesze',
        outdoorSports: 'Sportowe Aktywności',
        runningClub: 'Klub Biegacza',
        volleyballMatch: 'Mecze Siatkówki',
        picnicInThePark: 'Pikniki na Trawie',
        networkingDrinks: 'Networking przy Drinku',
        movieNight: 'Wieczory Filmowe',
        streetFoodTour: 'Kulinarna Wędrówka',
        guitarJam: 'Wspólne Granie',
        photographyWalk: 'Spacery Fotograficzne',
        comedyNight: 'Wieczory Stand-up',
        techMeetup: 'Spotkania Technologiczne',
      },
      time: {
        hours: '0 godzin | 1 godzina | {n} godziny | {n} godzin',
        days: '0 dni | 1 dzień | {n} dni | {n} dni',
      },
      participants: {
        count: '0 osób | 1 osoba | {n} osoby | {n} osób',
      },
      chat: {
        title: 'Czaty',
        waitingForResponse: 'Oczekiwanie na odpowiedź...',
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
        noComments: 'Brak komentarzy',
      },
      radius: {
        title: 'Promień',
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
      offer: {
        pageTitle: 'Szczegóły oferty',
        buttons: {
          requestToJoin: 'Dołącz do oferty',
          cancelRequest: 'Anuluj prośbę',
        },
        modal: {
          sendRequest: 'Wyślij prośbę',
          requestConfirmation:
            'Czy na pewno chcesz wysłać prośbę o dołączenie do tej oferty?',
          cancelRequest: 'Anuluj prośbę',
          cancelConfirmation: 'Czy na pewno chcesz anulować swoją prośbę?',
          buttons: {
            cancel: 'Anuluj',
            send: 'Wyślij prośbę',
            sending: 'Wysyłanie...',
            back: 'Wróć',
            confirmCancel: 'Anuluj prośbę',
            canceling: 'Anulowanie...',
          },
        },
        notifications: {
          requestSent: 'Prośba została wysłana',
          requestError: 'Nie udało się wysłać prośby',
          requestCanceled: 'Prośba została anulowana',
          cancelError: 'Nie udało się anulować prośby',
          alreadyRequested: 'Już wysłałeś prośbę o dołączenie do tej oferty',
        },
      },
      offers: {
        addActivity: 'Dodaj aktywność',
        noActivitiesFound: 'Nie znaleziono aktywności',
        changeRadiusOrLocation: 'zmień promień lub lokalizację',
        whereToLook: 'Gdzie szukać?',
        selectLocationInTopMenu: 'Wybierz lokalizację w górnym menu',
        searching: 'Wyszukiwanie',
        forActivitiesAround: 'aktywności w okolicy',
        noFavsFound: 'Brak ulubionych ofert',
        joinRequests: {
          title: 'Prośby o dołączenie',
          accept: 'Akceptuj',
          accepting: 'Akceptowanie...',
          acceptSuccess: 'Prośba została zaakceptowana',
          acceptError: 'Nie udało się zaakceptować prośby',
          pending: 'Oczekujące prośby',
          accepted: 'Zaakceptowane prośby',
          statusAccepted: 'Zaakceptowano',
          cancelAcceptance: {
            title: 'Anuluj akceptację',
            message:
              'Czy na pewno chcesz anulować tę akceptację? Użytkownik będzie musiał zostać ponownie zaakceptowany, aby dołączyć.',
            confirm: 'Anuluj akceptację',
            cancelling: 'Anulowanie...',
            success: 'Akceptacja została anulowana',
            error: 'Nie udało się anulować akceptacji',
          },
          remove: {
            title: 'Usuń prośbę',
            message: 'Czy na pewno chcesz usunąć tę prośbę?',
            confirm: 'Usuń',
            removing: 'Usuwanie...',
            success: 'Prośba została usunięta',
            error: 'Nie udało się usunąć prośby',
          },
          unacceptSuccess: 'Cofnięto akceptację prośby',
          unacceptError: 'Nie udało się cofnąć akceptacji',
          unaccept: {
            title: 'Cofnij akceptację',
            message: 'Czy na pewno chcesz cofnąć akceptację tej prośby?',
            confirm: 'Cofnij akceptację',
            unaccepting: 'Cofanie akceptacji...',
          },
        },
        myOffers: 'Moje oferty',
        limits: {
          remaining: 'Pozostało do dodania: {count}',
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
            date: {
              label: 'Data',
              error: 'Wybierz datę',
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
            date: {
              past: 'Data nie może być w przeszłości',
            },
            limit: 'Możesz mieć maksymalnie 3 aktywne oferty',
            submission: 'Nie udało się dodać oferty',
          },
          success: 'Oferta została dodana pomyślnie!',
        },
        card: {
          seeMore: 'Zobacz więcej',
          selectLocation: 'wybierz lokalizację',
          noResults: 'Brak wyników',
          noActivities: 'Brak dodanych aktywności',
          sureDelete: 'Czy na pewno chcesz usunąć tę ofertę?',
          sureDeleteUndone: 'Tej akcji nie można cofnąć.',
          deleteOffer: 'Usuń',
          deletingOffer: 'Usuwanie',
          offerArchivedSuccess: 'Oferta została zarchiwizowana',
          offerArchivedError: 'Błąd podczas archiwizacji oferty',
          expired: 'Zakończona',
          ongoing: 'Trwa',
          timeLeft: 'Pozostało',
          timeNotSet: 'Nie ustawiono czasu',
          duration: 'Czas trwania',
          durationNotSet: 'Nie ustawiono czasu trwania',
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
              date: {
                label: 'Data',
                placeholder: 'Wybierz datę',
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
          submittingRating: 'Dodawanie oceny...',
          ratingSubmitedSucces: 'Ocena została dodana pomyślnie',
          ratingSubmitedError: 'Nie udało się dodać oceny',
          addUserOpinion: 'Dodaj opinię o użytkowniku',
          userDidNotRespond: 'Użytkownik nie odpowiedział',
          comment: 'Komentarz (opcjonalnie)',
          updateRating: 'Zaktualizuj ocenę',
        },
        search: 'Szukaj...',
      },
      favorites: {
        title: 'Ulubione',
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
          add: 'Dodaj do znajomych',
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
      user: {
        profile: {
          title: 'Profil użytkownika',
          notFound: 'Nie znaleziono użytkownika',
          error: 'Błąd podczas ładowania profilu użytkownika',
        },
        offers: {
          title: 'Aktywności użytkownika',
          noOffers: 'Ten użytkownik nie utworzył jeszcze żadnych aktywności',
          error: 'Błąd podczas ładowania ofert użytkownika',
        },
        actions: {
          friendAdded: 'Użytkownik dodany do znajomych',
          friendRemoved: 'Użytkownik usunięty ze znajomych',
          friendError: 'Błąd podczas aktualizacji statusu znajomego',
        },
      },
    },
  },
}));
