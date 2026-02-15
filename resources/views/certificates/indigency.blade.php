{{-- resources/views/certificate_indigency.blade.php --}}
<!doctype html>
<html lang="en">

<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>Certificate of Indigency</title>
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
            CERTIFICATE OF INDIGENCY</h1>

        <section class="seal-body">
            <table style="width: 100%; border-collapse: collapse;">
                <tr>



                    {{-- RIGHT SIDE: CONTENT --}}
                    <td colspan="2"
                        style="   vertical-align: top;  padding: 10px; font-size: 12pt;line-height: 1.6;text-align: justify;width: 75%;">
                        <p style="text-align: center; font-weight:600;">TO WHOM IT MAY CONCERN:</p>

                        <p>
                            This is to certify that <strong>Mr/Ms.
                                {{ '_________________________' }}</strong>,
                            {{  '____' }} years of age, is a bonafide resident of Barangay
                            {{  'Patimbao' }},
                            {{  'Santa Cruz' }},
                            {{  'Laguna' }}.
                        </p>

                        <p>
                            This is to certify further that, family census of records fixed in the Barangay shows that
                            his/her family belongs to a low-income earning household and is considered an
                            <b>INDIGENT FAMILY</b> in this Barangay.
                        </p>

                        <p>
                            This certification is issued upon the request of the above-named person purposely for
                            <strong>{{ '_________________________' }}</strong>.
                        </p>

                        <p style="margin-top: 28px;">
                            Issued this {{  '____' }} day of {{  '________' }},
                            {{  '____' }} at
                            {{ 'Barangay Patimbao, Santa Cruz, Laguna' }}.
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