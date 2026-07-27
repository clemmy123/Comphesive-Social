<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('daycare_centers', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('institution_id')->nullable()->constrained('institutions')->nullOnDelete();
            $table->string('name');
            $table->integer('capacity')->default(30);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('daycare_admissions', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('beneficiary_id')->nullable()->constrained('beneficiaries')->nullOnDelete();
            $table->foreignUuid('daycare_center_id')->nullable()->constrained('daycare_centers')->nullOnDelete();
            $table->string('child_name');
            $table->date('admission_date');
            $table->string('status')->default('active');
            $table->timestamps();
            $table->softDeletes();
            $table->index('status');
        });

        Schema::create('daycare_attendance', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('admission_id')->constrained('daycare_admissions')->cascadeOnDelete();
            $table->date('date');
            $table->time('check_in')->nullable();
            $table->time('check_out')->nullable();
            $table->string('status')->default('present');
            $table->timestamps();
            $table->unique(['admission_id', 'date']);
        });

        Schema::create('daycare_activities', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('daycare_center_id')->nullable()->constrained('daycare_centers')->nullOnDelete();
            $table->date('activity_date');
            $table->string('title');
            $table->text('description')->nullable();
            $table->timestamps();
        });

        Schema::create('daycare_meals', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('admission_id')->nullable()->constrained('daycare_admissions')->nullOnDelete();
            $table->date('meal_date');
            $table->string('meal_type');
            $table->string('menu');
            $table->boolean('consumed')->default(true);
            $table->timestamps();
        });

        Schema::create('daycare_payments', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('admission_id')->constrained('daycare_admissions')->cascadeOnDelete();
            $table->decimal('amount', 12, 2);
            $table->date('payment_date');
            $table->string('method');
            $table->string('receipt_number')->unique();
            $table->string('status')->default('paid');
            $table->timestamps();
        });

        Schema::create('daycare_messages', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('admission_id')->constrained('daycare_admissions')->cascadeOnDelete();
            $table->foreignId('sender_id')->nullable()->constrained('users')->nullOnDelete();
            $table->text('message');
            $table->timestamp('read_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('daycare_messages');
        Schema::dropIfExists('daycare_payments');
        Schema::dropIfExists('daycare_meals');
        Schema::dropIfExists('daycare_activities');
        Schema::dropIfExists('daycare_attendance');
        Schema::dropIfExists('daycare_admissions');
        Schema::dropIfExists('daycare_centers');
    }
};
