<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('blotters', function (Blueprint $table) {
            $table->id();
            $table->text('complainant_name'); // Name of the person filing the complaint John
            $table->text('respondent_name');  // Name of the person being complained about
            $table->text('incident_description'); // Description of the incident
            $table->date('date_reported'); // Date when the incident happened
            $table->string('status')->default('pending'); // Status of the blotter (e.g., pending, settled)
            $table->timestamps();
            $table->fullText(['complainant_name', 'respondent_name'], 'blotters_fulltext');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('blotters');
    }
};
