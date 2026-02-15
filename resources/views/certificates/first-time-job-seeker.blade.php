{{-- resources/views/certificate_indigency.blade.php --}}
<!doctype html>
<html lang="en">

<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>Certificate of First Time Job Seeker</title>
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


        @media print {
            .page {
                box-shadow: none;
                margin: 0;

            }
        }
    </style>
</head>

<body>
    <div class="page">



        <h1 style="text-align: center; margin: 20px 0 18px; font-size: 18pt; font-weight: 900;">
            CERTIFICATION</h1>

        <section class="seal-body">
            <table style="width: 100%; border-collapse: collapse;">
                <tr>


                    {{-- RIGHT SIDE: CONTENT --}}
                    <td colspan="2"
                        style="   vertical-align: top;  padding: 10px; font-size: 12pt;line-height: 1.6;text-align: justify;width: 75%;">
                        <p style="text-align: center; font-weight:600;">TO WHOM IT MAY CONCERN:</p>

                        <p>
                            Greetings of peace!<strong>
                                _________________________</strong>,
                            a bonafide resident of Barangay
                            Patimbao
                            Santa Cruz
                            Laguna
                            for <b>___</b>, is qualified availee of RA 11261 or the <b> FIRST TIME
                                JOBSEEKER ACT OF 2019</b>.
                        </p>

                        <p>
                            I further certify that the holder/bearer was informed of his/her rights, including the
                            duties and responsibilities accorded by RA 11261 through the <b>Oath of Undertaking</b>
                            he/she has
                            signed and executed in the presence of our Barangay Official.f
                        </p>


                        <p style="margin-top: 28px;">
                            Signed this day ____ of ________,
                            {{ '____' }} at
                            {{  '______________________' }}.
                        </p>

                        <p>
                            This Certification is valid only for one (1) year from the issuance.
                        </p>



                    </td>
                </tr>
            </table>


        </section>

        <div style=" margin-top: 30px;font-style: italic;text-align: center;color:red">Note: Not VALID without a SEAL
        </div>
    </div>
</body>

</html>