<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('certificates', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users');
            $table->string('registration_certificate_number')->nullable()->comment('Registration Certificate Number for Barangay Clearance');
            $table->string('barangay_clearance_form_number')->nullable()->comment('Barangay Clearance Form Number for Barangay Clearance');
            $table->string('certificate_type')->nullable()->comment('Indigency, Barangay Clearance, Business Permit, etc.');
            $table->date('issued_on')->useCurrent()->comment('Date when the certificate was issued');
            $table->string('status')->default('pending')->comment('Status of the certificate application (pending, approved, rejected)');
               $table->text('reason')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('certificates');
    }
};
