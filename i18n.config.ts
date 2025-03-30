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
        shareButton: 'Check out this awesome activity!',
        share: 'Share',
      },
      notifications: {
        joinRequest: {
          title: 'New join request',
          body: '{userName} wants to join your activity: {offerTitle}',
        },
        requestAccepted: {
          title: 'Request accepted',
          body: 'Your request to join {offerTitle} has been accepted!',
        },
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
          title: 'My Activities',
          label: 'Hide my activities',
        },
        reset: 'Reset',
        apply: 'Apply',
      },
      myOffers: {
        tabs: {
          active: 'Active',
          archived: 'Archived',
          finished: 'Finished',
        },
        noActiveOffers: 'No active offers',
        noArchivedOffers: 'No archived offers',
        noFinishedOffers: 'No finished offers',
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
          view: 'View Activity',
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
        tabs: {
          pending: 'Pending',
          accepted: 'Accepted',
          finished: 'Finished',
          noFinishedRequests: 'No finished requests',
          noPendingRequests: 'No pending requests',
          noAcceptedRequests: 'No accepted requests',
        },
        addUserOpinion: 'Add user opinion',
        userNotResponded: 'User did not respond',
        didNotAcceptedAnyRequests: 'You have not accepted any requests',
      },
      auth: {
        verification: {
          emailSent:
            'Verification email has been sent. Please check your inbox.',
        },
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
              tooShort: 'Username must be at least 3 characters long',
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
      docs: {
        docs: 'Documents',
        privacy: 'Privacy Policy',
        cookies: 'Cookies Policy',
        terms: 'Terms and Conditions',
        csae: 'Child Safety Policy',
      },
      settings: {
        profile: {
          anonymous: 'Anonymous',
          changeUsername: 'Change username',
          newDisplayName: 'New display name',
          save: 'Save',
          updatePhoto: 'Update Profile Picture',
          cropAndSave: 'Crop',
        },
        menu: {
          myOffers: 'My offers',
          friends: 'Friends',
          defaultLocation: 'Default Location',
          locationNotSet: 'Not set',
          radiusNotSet: 'Not set',
          logout: 'Logout',
          deleteAccount: 'Delete Account',
          language: 'Language',
          defaultRadius: 'Default Radius',
          notifications: 'Notifications',
          docs: 'Dokumenty',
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
        socialActivities: 'Social Activities',
        educationMentoring: 'Education & Mentoring',
        healthWellness: 'Health & Wellness',
        creativeCollaboration: 'Creative Collaboration',
        sportsRecreation: 'Sports & Recreation',
        professionalNetworking: 'Professional Networking',
        volunteerOpportunities: 'Volunteer Opportunities',
        beerAndChill: 'Beer and Chill',
        foodieGatherings: 'Foodie Meetups',
        coffeeChat: 'Coffee and Conversation',
        boardGames: 'Board Games',
        sportsBar: 'Sports Bar',
        nightOutDancing: 'Night Out Dancing',
        wineAndCheese: 'Wine and Cheese',
        hikingAdventures: 'Hiking Adventures',
        runningClub: 'Running Club',
        movieNight: 'Movie Nights',
        guitarJam: 'Guitar Jam Session',
        photography: 'Photography',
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
        pageTitle: 'Activity details',
        buttons: {
          requestToJoin: 'Request to join',
          cancelRequest: 'Cancel request',
        },
        modal: {
          sendRequest: 'Send Request',
          requestConfirmation:
            'Are you sure you want to send a request to join this activity?',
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
          requestCanceled: 'Cancel request',
          cancelError: 'Failed to cancel request',
          alreadyRequested: 'You have already requested to join this activity',
          someone: 'Someone',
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
          error: 'You can only have up to 3 active activities at a time',
        },
        form: {
          emailVerification: {
            title: 'Email Verification Required',
            message: 'Please verify your email before adding new offers.',
            resend: 'Resend Verification Email',
            resending: 'Sending...',
            resendSuccess: 'Verification email sent! Please check your inbox.',
            resendError:
              'Could not send verification email. Please try again later.',
            required: 'Please verify your email before adding new offers.',
            clickToRefresh: 'Click to refresh',
          },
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
          submit: 'Add Activity',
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
            limit: 'You can only have up to 3 active activities at a time',
            submission: 'Failed to add activity',
          },
          success: 'Activity added successfully!',
        },
        card: {
          seeMore: 'See more',
          selectLocation: 'select a location',
          noResults: 'No results',
          noActivities: 'No activities added',
          sureDelete: 'Are you sure you want to delete this activity?',
          sureDeleteUndone: 'This action cannot be undone.',
          deleteOffer: 'Delete',
          deletingOffer: 'Deleting',
          offerArchivedSuccess: 'Activity archived successfully',
          offerArchivedError: 'Error archiving activity',
          expired: 'Finished',
          ongoing: 'Ongoing',
          timeLeft: 'Time to start',
          timeNotSet: 'Time not set',
          duration: 'Duration',
          durationNotSet: 'Duration not set',
          join: 'Join',
          joined: 'Joined',
        },
        edit: {
          title: 'Edit Activity',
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
              update: 'Update Activity',
              cancel: 'Cancel',
            },
          },
          notifications: {
            notFound: 'Activity not found',
            loadError: 'Error loading activity data',
            updateSuccess: 'Activity updated successfully!',
            updateError: 'Error updating activity',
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
          add: 'Add',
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
          name: 'BuddSeek',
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
          error: 'Error loading user activities',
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
        share: 'Udostępnij',
        shareButton: 'Zobacz te fantastyczne aktywności!',
      },
      notifications: {
        joinRequest: {
          title: 'Nowa prośba o dołączenie',
          body: '{userName} chce dołączyć do Twojej aktywności: {offerTitle}',
        },
        requestAccepted: {
          title: 'Prośba zaakceptowana',
          body: 'Twoja prośba o dołączenie do {offerTitle} została zaakceptowana!',
        },
      },
      pullToRefresh: {
        refreshing: 'Odświeżanie...',
        hold: 'Przytrzymaj by odświeżyć...',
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
          title: 'Moje aktywności',
          label: 'Ukryj moje aktywności',
        },
        reset: 'Resetuj',
        apply: 'Zastosuj',
      },
      myOffers: {
        tabs: {
          active: 'Aktywne',
          archived: 'Zarchiwizowane',
          finished: 'Zakończone',
        },
        noActiveOffers: 'Brak aktywnych aktywności',
        noArchivedOffers: 'Brak zarchiwizowanych aktywności',
        noFinishedOffers: 'Brak zakończonych aktywności',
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
          view: 'Zobacz aktywność',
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
        tabs: {
          pending: 'Oczekujące',
          accepted: 'Zaakceptowane',
          finished: 'Zakonczone',
          noFinishedRequests: 'Brak zakończonych prośb',
          noPendingRequests: 'Nie wysłałeś jeszcze żadnych próśb',
          noAcceptedRequests: 'Nie przyjęto żadnych próśb',
        },
        addUserOpinion: 'Dodaj opinię',
        userNotResponded: 'Użytkownik nie odpowiedział',
        didNotAcceptedAnyRequests: 'Nie przyjęto żadnych próśb',
      },
      auth: {
        verification: {
          emailSent:
            'Email weryfikacyjny został wysłany. Sprawdzaj swoję skrzynę pocztą.',
        },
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
              label: 'Akceptuję ',
              link: 'Regulamin',
            },
            privacy: {
              label: 'Akceptuję ',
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
      docs: {
        docs: 'Dokumenty',
        privacy: 'Polityka Prywatności',
        cookies: 'Polityka Cookies',
        terms: 'Regulamin',
        csae: 'Polityka CSEA',
      },
      settings: {
        profile: {
          anonymous: 'Anonim',
          changeUsername: 'Zmień nazwę użytkownika',
          newDisplayName: 'Nowa nazwa wyświetlana',
          save: 'Zapisz',
          updatePhoto: 'Zaktualizuj zdjęcie profilowe',
          cropAndSave: 'Przytnij',
        },
        menu: {
          myOffers: 'Moje aktywności',
          friends: 'Znajomi',
          defaultLocation: 'Domyślna lokalizacja',
          locationNotSet: 'Nie ustawiono',
          radiusNotSet: 'Nie ustawiono',
          logout: 'Wyloguj',
          deleteAccount: 'Usuń konto',
          language: 'Język',
          defaultRadius: 'Domyślny promień',
          notifications: 'Powiadomienia',
          docs: 'Dokumenty',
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
        socialActivities: 'Aktywności Społeczne',
        educationMentoring: 'Edukacja i Mentoring',
        healthWellness: 'Zdrowie i Dobre Samopoczucie',
        creativeCollaboration: 'Współpraca Kreatywna',
        sportsRecreation: 'Sport i Rekreacja',
        professionalNetworking: 'Networking Zawodowy',
        volunteerOpportunities: 'Możliwości Wolontariatu',
        beerAndChill: 'Piwko ze Znajomymi',
        foodieGatherings: 'Wspólne Podjadanie',
        coffeeChat: 'Rozmowy przy Kawie',
        boardGames: 'Gry Planszowe',
        sportsBar: 'Sports Bar',
        nightOutDancing: 'Nocne Szaleństwo',
        wineAndCheese: 'Wino i Sery',
        hikingAdventures: 'Wędrówki',
        runningClub: 'Klub Biegacza',
        movieNight: 'Wieczory Filmowe',
        guitarJam: 'Wspólne Granie',
        photography: 'Fotografia',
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
        pageTitle: 'Szczegóły aktywności',
        buttons: {
          requestToJoin: 'Dołącz do aktywności',
          cancelRequest: 'Anuluj prośbę',
        },
        modal: {
          sendRequest: 'Wyślij prośbę',
          requestConfirmation:
            'Czy na pewno chcesz wysłać prośbę o dołączenie do tej aktywności?',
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
          alreadyRequested:
            'Już wysłałeś prośbę o dołączenie do tej aktywności',
          someone: 'Ktoś',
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
        noFavsFound: 'Brak ulubionych aktywności',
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
        myOffers: 'Moje aktywności',
        limits: {
          remaining: 'Pozostało do dodania: {count}',
          checking: 'Sprawdzanie dostępności',
          error: 'Możesz mieć maksymalnie 3 aktywne aktywności',
        },
        form: {
          emailVerification: {
            title: 'Wymagana weryfikacja e-mail',
            message:
              'Proszę zweryfikować adres e-mail przed dodawaniem nowych aktywności.',
            resend: 'Wyślij ponownie e-mail weryfikacyjny',
            resending: 'Wysyłanie...',
            resendSuccess:
              'E-mail weryfikacyjny wysłany! Sprawdź swoją skrzynkę odbiorczą.',
            resendError:
              'Nie udało się wysłać e-maila weryfikacyjnego. Spróbuj ponownie później.',
            required:
              'Proszę zweryfikować adres e-mail przed dodawaniem nowych aktywności.',
            clickToRefresh: 'Kliknij aby odświeżyć',
          },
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
          submit: 'Dodaj aktywność',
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
            limit: 'Możesz mieć maksymalnie 3 aktywne aktywności',
            submission: 'Nie udało się dodać aktywności',
          },
          success: 'Aktywność została dodana pomyślnie!',
        },
        card: {
          seeMore: 'Zobacz więcej',
          selectLocation: 'wybierz lokalizację',
          noResults: 'Brak wyników',
          noActivities: 'Brak dodanych aktywności',
          sureDelete: 'Czy na pewno chcesz usunąć tę aktywność?',
          sureDeleteUndone: 'Tej akcji nie można cofnąć.',
          deleteOffer: 'Usuń',
          deletingOffer: 'Usuwanie',
          offerArchivedSuccess: 'Aktywność została zarchiwizowana',
          offerArchivedError: 'Błąd podczas archiwizacji aktywności',
          expired: 'Zakończona',
          ongoing: 'Trwa',
          timeLeft: 'Czas do startu',
          timeNotSet: 'Nie ustawiono czasu',
          duration: 'Czas trwania',
          durationNotSet: 'Nie ustawiono czasu trwania',
          join: 'Dołącz',
          joined: 'Dołączono',
        },
        edit: {
          title: 'Edytuj aktywność',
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
              update: 'Zaktualizuj aktywność',
              cancel: 'Anuluj',
            },
          },
          notifications: {
            notFound: 'Nie znaleziono aktywności',
            loadError: 'Błąd podczas ładowania danych aktywności',
            updateSuccess: 'Aktywność została zaktualizowana!',
            updateError: 'Błąd podczas aktualizacji aktywności',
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
          add: 'Dodaj',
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
          name: 'BuddSeek',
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
          error: 'Błąd podczas ładowania aktywności użytkownika',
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
