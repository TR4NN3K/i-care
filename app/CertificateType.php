<?php

namespace App;

enum CertificateType: string
{
    case INDIGENCY = 'indigency';
    case BARANGAY_CLEARANCE = 'barangay_clearance';
    case FIRST_TIME_JOB_SEEKER = 'first_time_job_seeker';
}
