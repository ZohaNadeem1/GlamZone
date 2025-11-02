import { Component, Input, OnInit } from '@angular/core';
import { ApexNonAxisChartSeries, ApexChart, ApexResponsive, ApexAxisChartSeries, ApexDataLabels, ApexFill, ApexLegend, ApexPlotOptions, ApexStroke, ApexTooltip, ApexXAxis, ApexYAxis } from 'ng-apexcharts';
import { DashboardService } from 'src/app/service/dashboard.firebase.service';

@Component({
  selector: 'app-dashboard-multi-axis',
  templateUrl: './dashboard-multi-axis.component.html',
  styleUrls: ['./dashboard-multi-axis.component.css']
})
export class DashboardMultiAxisComponent implements OnInit {

  @Input() series : any
  
  chartOptions: Partial<ChartOptions>;

  constructor(private dashboardService : DashboardService) { 
    
    this.chartOptions = {
        series: [
          {
            name: "JOBS",
            data: [44, 55, 57, 56, 61, 58, 63, 60, 66, 65 , 14 , 23]
          },
          {
            name: "SERVICES",
            data: [44, 55, 57, 56, 61, 58, 63, 60, 66 , 65 , 24 , 23]
          },
          {
            name: "BOOKINGS",
            data: [76, 85, 101, 98, 87, 105, 91, 100, 94 , 65 , 44 , 23]
          }
        ],
        chart: {
          type: "bar",
          height: 350
        },
        plotOptions: {
          bar: {
            horizontal: false,
            columnWidth: "80%",
          }
        },
        dataLabels: {
          enabled: false
        },
        stroke: {
          show: true,
          width: 2,
          colors: ["transparent"]
        },
        xaxis: {
          categories: [
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul",
            "Aug",
            "Sep",
            "Oct",
            "Nov",
            "Dec"
          ]
        },
        yaxis: {
          title: {
            text: " (count)"
          }
        },
        fill: {
          opacity: 1
        },
        tooltip: {
          y: {
            formatter: function(val) {
              return " " + val + " count";
            }
          }
        }
      };
  }

  ngOnInit() {
    
  }

}
export type ChartOptions = {
    series: ApexAxisChartSeries;
    chart: ApexChart;
    dataLabels: ApexDataLabels;
    plotOptions: ApexPlotOptions;
    yaxis: ApexYAxis;
    xaxis: ApexXAxis;
    fill: ApexFill;
    tooltip: ApexTooltip;
    stroke: ApexStroke;
    legend: ApexLegend;
  };