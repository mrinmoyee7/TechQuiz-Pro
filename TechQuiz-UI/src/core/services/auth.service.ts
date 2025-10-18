// import { Injectable } from '@angular/core';
// import { CustomDatePipe } from 'src/pipes/date/custom-date.pipe';
// import { CommonServiceService } from './common/common-service.service';

// @Injectable({
//   providedIn: 'root'
// })
// export class AuthService {

//   timerInterval: any;


//   constructor(private commonService: CommonServiceService,
//     private datePipe: CustomDatePipe) { }

//   /**
//    * @description regenerating token
//    */
//   renewAuthToken() {
//     try {
//       clearInterval(this.timerInterval);
//       this.commonService.getAPICall({ url: "/refresh_token" }).subscribe(
//         (res) => renrewAuthTokenDone(res),
//       );
//       const renrewAuthTokenDone = (res: any) => {
//         if (res.data && res.data.accessToken != null) {
//           //localStorage.setItem('isLogin', 'f');

//           localStorage.setItem("token", res.data.accessToken);
//           localStorage.setItem("email", res.data.accessToken);
//           // localStorage.setItem("phone", res.data.email);
//           localStorage.setItem('loggedIn', JSON.stringify(res));
//           localStorage.setItem("loginStatus", "1")
//           // init timer again
//           this.initTimer();
//         }
//         else {
//           localStorage.setItem('isLogin', 't');
//         }
//       };
//     } catch (err) {
//       console.error(err);
//     }
//   }


//   initTimer() {
//     try {
//       // get token from localStorage
//       const accessToken = localStorage.getItem("token");
//       // console.log('accessToken', accessToken);
//       // token consists in 3 parts and we need the middle one.
//       // split the token with '.'
//       if (typeof accessToken != 'undefined' && accessToken) {
//         const accessTokenSplit = accessToken.split('.');
//         const accessPayloadPart = accessTokenSplit[1];
//         // base64 decode the payload part to get the stored info
//         //console.log(JSON.parse(window.atob(accessPayloadPart)));
//         const decodedPayload = JSON.parse(window.atob(accessPayloadPart));
//         const tokenExpiryTimestamp = decodedPayload.exp;
//         //console.log('tokenExpiryTimestamp',tokenExpiryTimestamp);
//         const timeRemainingInSeconds = this.datePipe.compareTime(new Date(), new Date(tokenExpiryTimestamp * 1000));
//         // TODO: time remaining must not be below refresh interval value
//         //console.log('timeRemainingInSeconds',timeRemainingInSeconds);
//         this.commonService.tokenExpiresInSecond.next(timeRemainingInSeconds * 1000);
//         // console.log('initTimer start');
//         this.timerInterval = setInterval(() => {
//           this.commonService.tokenExpiresInSecond.next(this.commonService.tokenExpiresInSecond.getValue() - 1);
//           // console.log('timer->', this.commonService.tokenExpiresInSecond.getValue());
//         }, 1000);
//       }
//     } catch (e) {
//       console.error('initTimer:Err->', e);
//     }
//   }

//   setToken(token: string) {
//     localStorage.setItem('token', token);
//     // You can set other token-related data if needed
//     this.isAuthenticated = true;
//     this.initTimer(); // Initialize timer when setting token
//   }
//   //For Login Authentication
//   ngOnInit() {
//     // Check for authentication token on page load
//     const accessToken = localStorage.getItem('token');
//     if (accessToken) {
//       // Validate the token and set authentication state
//       if (this.validateToken(accessToken)) {
//         this.isAuthenticated = true;
//         this.initTimer();
//       } else {
//         // Token is invalid, perform logout
//         this.logout();
//       }
//     }
//   }

//   private validateToken(token: string): boolean {
//     // Implement token validation logic here
//     if (typeof token != 'undefined' && token) {
//       return true;
//     }
//     // You might want to check the token expiration, signature, etc.
//     // Return true if the token is valid, false otherwise
//     return false;
//   }


//   private isAuthenticated = false;

//   private destination: string | null = null;

//   setDestination(destination: string) {
//     this.destination = destination;
//   }

//   getDestination(): string | null {
//     return this.destination;
//   }


//   login(userData: any) {
//     // Set isAuthenticated to true upon successful login
//     if (userData && userData.accessToken) {
//       localStorage.setItem('token', userData.accessToken);
//       localStorage.setItem('email', userData.email);
//       localStorage.setItem('loggedIn', JSON.stringify(userData));
//       localStorage.setItem('loginStatus', '1');
//       this.isAuthenticated = true;
//       // Initialize the timer after successful login
//       this.initTimer();
//     }
//   }

//   logout() {
//     // Clear user-related data and set isAuthenticated to false on logout
//     localStorage.removeItem('token');
//     localStorage.removeItem('email');
//     localStorage.removeItem('phone');
//     localStorage.removeItem('loggedIn');
//     localStorage.removeItem('loginStatus');
//     localStorage.setItem('loginStatus', '0');
//     this.isAuthenticated = false;

//     // Clear the timer interval
//     clearInterval(this.timerInterval);
//   }


//   isLoggedIn() {
//     return this.isAuthenticated;
//   }



// }





























import { Injectable } from '@angular/core';
import { CustomDatePipe } from 'src/pipes/date/custom-date.pipe';
import { CommonServiceService } from './common/common-service.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {


  timerInterval: any;

  constructor(private commonService: CommonServiceService,
    private datePipe: CustomDatePipe) { }

  renewAuthToken() {
    try {
      clearInterval(this.timerInterval);
      this.commonService.getAPICall({ url: "/refresh_token" }).subscribe(
        (res) => {
          if (res.data && res.data.accessToken != null) {
            localStorage.setItem("token", res.data.accessToken);
            localStorage.setItem("email", res.data.email);
            localStorage.setItem('loggedIn', JSON.stringify(res.data));
            localStorage.setItem("loginStatus", "1")
            this.initTimer();
          } else {
            localStorage.setItem('isLogin', 't');
          }
        },
        (err) => {
          console.error("Error renewing token:", err);
          // Handle error, maybe show a message to the user
        }
      );
    } catch (err) {
      console.error(err);
    }
  }

  initTimer() {
    try {
      const accessToken = localStorage.getItem("token");
      if (accessToken) {
        const accessTokenSplit = accessToken.split('.');
        const accessPayloadPart = accessTokenSplit[1];
        const decodedPayload = JSON.parse(window.atob(accessPayloadPart));
        const tokenExpiryTimestamp = decodedPayload.exp;
        const timeRemainingInSeconds = tokenExpiryTimestamp - Math.floor(Date.now() / 1000);
        this.commonService.tokenExpiresInSecond.next(timeRemainingInSeconds * 1000);
        this.timerInterval = setInterval(() => {
          this.commonService.tokenExpiresInSecond.next(this.commonService.tokenExpiresInSecond.getValue() - 1000);
        }, 1000);
      }
    } catch (e) {
      console.error('initTimer:Err->', e);
    }
  }

  setToken(token: string) {
    localStorage.setItem('token', token);
    this.initTimer();
  }

  private validateToken(token: string): boolean {
    try {
      const tokenParts = token.split('.');
      const payload = JSON.parse(atob(tokenParts[1]));

      // Check for expiration
      const currentTimestamp = Math.floor(Date.now() / 1000);
      if (payload.exp && currentTimestamp >= payload.exp) {
        // Token has expired
        return false;
      }

      // Optionally, you can check for token signature here

      return true; // Token is valid
    } catch (error) {
      console.error('Error validating token:', error);
      return false; // An error occurred while validating the token
    }
  }




  ngOnInit() {
    // Check for authentication token on page load
    const accessToken = localStorage.getItem('token');
    if (accessToken) {
      // Validate the token and set authentication state
      if (this.validateToken(accessToken)) {
        this.isAuthenticated = true;
        this.initTimer();
      } else {
        // Token is invalid, perform logout
        this.logout();
      }
    }
  }




  private isAuthenticated = false;

  private destination: string | null = null;

  setDestination(destination: string) {
    this.destination = destination;
  }

  getDestination(): string | null {
    return this.destination;
  }


  login(userData: any) {
    // Set isAuthenticated to true upon successful login
    if (userData && userData.accessToken) {
      localStorage.setItem('token', userData.accessToken);
      localStorage.setItem('email', userData.email);
      localStorage.setItem('loggedIn', JSON.stringify(userData));
      localStorage.setItem('loginStatus', '1');
      this.isAuthenticated = true;
      // Initialize the timer after successful login
      this.initTimer();
    }
  }

  logout() {
    // Clear user-related data and set isAuthenticated to false on logout
    localStorage.removeItem('token');
    localStorage.removeItem('email');
    localStorage.removeItem('phone');
    localStorage.removeItem('loggedIn');
    localStorage.removeItem('loginStatus');
    localStorage.setItem('loginStatus', '0');
    this.isAuthenticated = false;

    // Clear the timer interval
    clearInterval(this.timerInterval);
  }


  isLoggedIn() {
    return this.isAuthenticated;
  }



}


































