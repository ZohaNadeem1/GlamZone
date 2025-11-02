import { Component, OnInit, ViewChild } from '@angular/core';
import { ApexChart, ApexNonAxisChartSeries, ApexResponsive, ChartComponent } from 'ng-apexcharts';
import { DashboardService } from 'src/app/service/dashboard.firebase.service';

export type ChartOptions = {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  responsive: ApexResponsive[];
  labels: any;
};

@Component({
  selector: 'app-profile-info',
  templateUrl: './profile-info.component.html',
  styleUrls: ['./profile-info.component.css']
})
export class ProfileInfoComponent implements OnInit {

  jobsAndSeriesStatus : any = []
  inactiveJobsAndServices : any = []
  annualStatistic : any = []

  chartOptions!: Partial<ChartOptions>;

  constructor(private dashboardService : DashboardService) { 
   
  }

  ngOnInit() {
    
    this.dashboardService.dashboardStatics().then((results : any) => {
        if(results){
          this.jobsAndSeriesStatus = results?.totalJobsAndServices;
          this.inactiveJobsAndServices = results?.totalInactiveJobsAndServices
          this.annualStatistic  = results?.annualStatics
          console.log('results', results)
        }
    })


  }


  

}
 
