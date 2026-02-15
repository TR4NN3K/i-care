{{-- resources/views/certificate_indigency.blade.php --}}
<!doctype html>
<html lang="en">

<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>Certificate of BARANGAY CLEARANCE</title>
    <style>
        body {
            font-family: "Georgia", "Times New Roman", Times, serif;
            color: #111;
            margin: 0;
            padding: 0;
            background: #fff;
        }


        .seal-body {
            position: relative;
            font-size: 12pt;
            line-height: 1.6;
            margin: 0;
            padding: 0;
            text-align: justify;
            z-index: 1;
        }

        .seal-body::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: url('/public/logo.webp') no-repeat center center;
            background-size: contain;
            opacity: 0.08;
            z-index: -1;
        }
    </style>
</head>

<body>
    <div class="page">


        <h1 style="text-align: center; margin: 20px 0 18px; font-size: 18pt; font-weight: 900;">
            BARANGAY CLEARANCE</h1>

        <section class="seal-body">

            <table style="width: 100%; border-collapse: collapse;">
                <tr>
                    {{-- LEFT SIDE: OFFICIALS --}}
                    <td class="officials" colspan="1">

                        <div style="width: 1in; height: 1in; border: 1px solid #000; text-align: center;">
                            Photo
                        </div>

                        <p style="padding:0px"><small>R.C No :
                                {{  '____________' }}</small></p>
                        <p style="padding:0px"><small>B.C.F No :
                                {{  '____________' }}</small></p>

                        <p style="padding:0px"><small>Issued at : {{  '____________' }}</small></p>
                        <p style="padding:0px"><small>Issued on : {{  '____________' }}</small></p>


                    </td>

                    {{-- RIGHT SIDE: CONTENT --}}
                    <td colspan="2"
                        style="   vertical-align: top;  padding: 10px; font-size: 12pt;line-height: 1.6;text-align: justify;width: 75%;">
                        <p style="text-align: center; font-weight:600;">TO WHOM IT MAY CONCERN:</p>

                        <p>
                            This is to certify that <strong>
                                {{ '_________________________' }}</strong>,
                            <span>{{ ucfirst('__________') }}</span>
                            <span>{{ ucfirst('__________') }}</span>

                            resident of
                            {{'Patimbao' }},
                            {{  'Santa Cruz' }},
                            {{ 'Laguna' }},
                            was born on {{  '__________' }} and that he / she has no derogatory / criminal
                            records filed in this Barangay.
                        </p>

                        <p style="margin-top: 28px;">
                            This certification is issued upon his / her request for:
                        </p>

                        <div>
                            <!-- Replace your current two <ul> with this -->
                            <table
                                style="width: 100%; border-collapse: collapse; table-layout: fixed; margin-top: 10px;">
                                <tr>
                                    <td style="width: 50%; vertical-align: top; padding: 0 10px;">
                                        <ul style="margin: 0; padding-left: 20px; list-style-type: circle;">
                                            <li>Local Employment</li>
                                            <li>Overseas Employment</li>
                                            <li>Business Permit</li>
                                            <li>Building Permit</li>
                                            <li>Fencing Permit</li>
                                            <li>Loan Purpose</li>
                                            <li>Meralco (Connection)</li>
                                            <li>Legal Purpose</li>
                                        </ul>
                                    </td>
                                    <td style="width: 50%; vertical-align: top; padding: 0 10px;">
                                        <ul style="margin: 0; padding-left: 20px; list-style-type: circle;">
                                            <li>SSS Purpose</li>
                                            <li>PhilHealth Purpose</li>
                                            <li>TIN Purpose</li>
                                            <li>Identification Card</li>
                                            <li>Franchise (Tricycle)</li>
                                            <li>Bank Requirements</li>
                                            <li>School Requirements</li>
                                            <li>Others:</li>
                                        </ul>
                                    </td>
                                </tr>

                            </table>
                        </div>



                        <div style="margin-top: 40px; padding: 0 40px;">
                            <div style="text-align: right; ">


                                <div style=" font-weight: bold; text-transform: uppercase;">
                                    {{ '_________________________' }}
                                </div>

                                <div>Applicant Signature</div>
                            </div>
                        </div>


                        <div style="margin-top: 40px; padding: 0 40px;">
                            <table style="width: auto; margin: 0 auto; border-collapse: collapse; table-layout: auto;">
                                <tr>
                                    <!-- LEFT THUMB -->
                                    <td style="text-align: center; padding: 0 10px;">
                                        <div
                                            style="border: 1px solid black; width: 60px; height: 60px; margin: 0 auto;">
                                        </div>
                                        <div style="font-size: 8pt; font-weight: 400; margin-top: 2px;">LEFT THUMB</div>
                                    </td>

                                    <!-- RIGHT THUMB -->
                                    <td style="text-align: center; padding: 0 10px;">
                                        <div
                                            style="border: 1px solid black; width: 60px; height: 60px; margin: 0 auto;">
                                        </div>
                                        <div style="font-size: 8pt; font-weight: 400; margin-top: 2px;">RIGHT THUMB
                                        </div>
                                    </td>
                                </tr>
                            </table>
                        </div>


                    </td>
                </tr>
            </table>


        </section>

        <div style=" margin-top: 30px;font-style: italic;text-align: center;color:red">Note: Not VALID without a SEAL
        </div>
    </div>
</body>

</html>