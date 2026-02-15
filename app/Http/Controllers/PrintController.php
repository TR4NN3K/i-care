<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PrintController extends Controller
{
    public function firstTimeJobSeeker()
    {
        return view("certificates.first-time-job-seeker");
    }
    public function barangayClearance()
    {
        return view("certificates.barangay-clearance");
    }
    public function indigency()
    {
        return view("certificates.indigency");
    }
}
