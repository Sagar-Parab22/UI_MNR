import {
  HttpClient,
  HttpErrorResponse,
  HttpHeaders,
} from "@angular/common/http";
import { Component } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { environment } from "../../../environment/environment";
import { CommonModule } from "@angular/common";

interface TokenPayload {
  unique_name: string;
}

interface MenuItem {
  ComponentRoutes: string;
}

@Component({
  selector: "app-authtoken",
  standalone: true,
  templateUrl: "./authtoken.component.html",
  styleUrls: ["./authtoken.component.scss"],
  imports: [CommonModule],
})
export class AuthtokenComponent {
  token: any;
  errormassges: any;
  isSuccess = true;
  UniqueKey: any;
  constructor(
    private router: Router,
    private httpClient: HttpClient,
    private route: ActivatedRoute
  ) {}
  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.UniqueKey = params["Key"];
      setTimeout(() => {
        history.replaceState(null, "", window.location.pathname);
      });

      var reqHeader = new HttpHeaders({
        "Content-Type": "application/json",
        "No-Auth": "True",
      });
      this.httpClient
        .get(
          environment.EntraUserAPIUrl +
            "UserDetails/GetUserDetails?Key=" +
            this.UniqueKey,
          { headers: reqHeader }
        )
        .subscribe({
          next: (response: any) => {
            var SessionInfo = response.SessionInfo;
            localStorage.removeItem("jwt");
            localStorage.setItem("jwt", SessionInfo.Token);
            localStorage.setItem(
              "SessionInfo",
              JSON.stringify(response.SessionInfo)
            );
            localStorage.setItem("Sites", JSON.stringify(response.Sites));
            localStorage.setItem(
              "Languages",
              JSON.stringify(response.Languages)
            );
            localStorage.setItem("UserDetails", JSON.stringify(response.User));
            if (response.Sites.length > 0) {
              var DefSiteObj = response.Sites[0];
              var modifiedSiteObj = {
                ID: DefSiteObj.SiteID,
                Code: DefSiteObj.SiteCode,
                Name: DefSiteObj.SiteName,
                EntityID: DefSiteObj.EntityID,
                EntityCode: DefSiteObj.EntityCode,
                EntityName: DefSiteObj.EntityName,
              };
              localStorage.setItem(
                "DefaultSite",
                JSON.stringify(modifiedSiteObj)
              );
            }
            if (response.Languages.length > 0) {
              var DefLanguagesObj = response.Languages[0];
              localStorage.setItem("Setlanguage", JSON.stringify("en"));

              localStorage.setItem(
                "DefaultLanguages",
                JSON.stringify(DefLanguagesObj)
              );
            } else {
              localStorage.setItem("Setlanguage", JSON.stringify("en"));
            }
            localStorage.setItem("Menus", JSON.stringify(response.Menus));

            this.router.navigate(["/dashboard"]);
          },
        });
    });
    // const hash = window.location.hash;
    // const token = hash?.split('=')[1];
    // if (token) {
    //   const decoded: TokenPayload = jwtDecode(token);
    //   const uniqueName = decoded.unique_name || 'Unknown User';
    //   sessionStorage.setItem('token', token);
    //   const bearerToken = 'Bearer ' + token;
    //   var reqHeader = new HttpHeaders({ 'Content-Type': 'application/json', 'No-Auth': 'True', 'Authorization': bearerToken });
    // this.httpClient.post(environment.apiUrl + 'Common/Account/UserDeatails', JSON.stringify(uniqueName), { headers: reqHeader }).subscribe({
    //   next: (response: any) => {
    //     if (response.success != undefined) {
    //       var errorArr = [];
    //       response.messages.forEach((a: any) => {
    //         errorArr.push(a.description);
    //         this.isSuccess = false;
    //       });
    //     }
    //     else {

    //       this.isSuccess = true;
    //       // Clear the previous token
    //       localStorage.removeItem('jwt');
    //       this.toastr.success('Welcome, You are successfully logged in.');
    //       // Set the new token
    //       localStorage.setItem('jwt', token);

    //       localStorage.setItem('UserDetails', JSON.stringify(response.User));
    //       localStorage.setItem('Sites', JSON.stringify(response.Sites));
    //       localStorage.setItem('Languages', JSON.stringify(response.Languages));
    //       localStorage.setItem('ExternalModules', JSON.stringify(response.ExternalModules));
    //       localStorage.setItem('SessionTimeOut', response.SessionTimeOut);
    //       localStorage.setItem('ReportBaseUrl', response.ReportBaseUrl);
    //       localStorage.setItem('AppVersion', response.AppVersion);
    //       localStorage.setItem('MFFDetails', JSON.stringify(response.MFFDetails));
    //       localStorage.setItem('MenuJSON', response.MenuJSON);

    //       if (response.Sites.length > 0) {
    //         var DefSiteObj = response.Sites[0];
    //         localStorage.setItem('DefaultSite', JSON.stringify(DefSiteObj));
    //       }
    //       if (response.Languages.length > 0) {
    //         var DefLanguagesObj = response.Languages[0];
    //         localStorage.setItem("Setlanguage", JSON.stringify(DefLanguagesObj.Language));

    //         localStorage.setItem('DefaultLanguages', JSON.stringify(DefLanguagesObj));
    //       }
    //       else {
    //         localStorage.setItem("Setlanguage", JSON.stringify("en"));

    //       }
    //       if (response.Languages.length > 0) {
    //         var DefModuleObj = response.ExternalModules.filter((a) => a.Name == 'ENABILL')[0];
    //         localStorage.setItem('DefaultModule', JSON.stringify(DefModuleObj));
    //       }
    //       localStorage.setItem('Modules', JSON.stringify(response.Modules));

    //       var moudles = response.Modules[0].sysmMenus;
    //       if (moudles.filter(a => a.ComponentRoutes == "/mgmtdashboard")) {
    //         this.router.navigate(['/mgmtdashboard']);
    //       }
    //       else {
    //         this.router.navigate(['/Dashboard']);
    //       }
    //       // this.router.navigate(['/']);
    //     }
    //   },
    //   error: (err: HttpErrorResponse) => {
    //     var errorArr = [];
    //     err.error.messages.forEach(function (a) {
    //       errorArr.push(a.description);
    //     });
    //     this.errormassges = errorArr;
    //   }
    // });

    // Clear the URL hash
    //   setTimeout(() => {
    //     history.replaceState(null, '', window.location.pathname);
    //   });

    //   // ✅ Load site after session is set
    //   // this.loadSiteId();

    // } else {
    //   const storedToken = sessionStorage.getItem('token'); // also fixed typo: "toekn"
    //   if (storedToken) {
    //     // You might decode it here as well, if needed
    //     // this.loadSiteId(); // ✅ Also call here if stored token is valid
    //   } else {
    //     // console.warn('No token found');
    //   }
    //   }

    // }
  }
}
