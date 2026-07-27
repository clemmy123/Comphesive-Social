<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('ecd_centers', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('institution_id')->nullable()->constrained('institutions')->nullOnDelete();
            $table->string('name');
            $table->integer('capacity')->default(50);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('ecd_children', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('beneficiary_id')->nullable()->constrained('beneficiaries')->nullOnDelete();
            $table->foreignUuid('ecd_center_id')->nullable()->constrained('ecd_centers')->nullOnDelete();
            $table->string('registration_number')->unique();
            $table->string('full_name');
            $table->date('date_of_birth');
            $table->string('gender');
            $table->date('admission_date');
            $table->string('status')->default('active');
            $table->timestamps();
            $table->softDeletes();
            $table->index(['status', 'ecd_center_id']);
        });

        Schema::create('ecd_parents', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('full_name');
            $table->string('phone');
            $table->string('relationship');
            $table->string('nida_number')->nullable();
            $table->text('address')->nullable();
            $table->timestamps();
        });

        Schema::create('ecd_child_parent', function (Blueprint $table) {
            $table->id();
            $table->foreignUuid('ecd_child_id')->constrained('ecd_children')->cascadeOnDelete();
            $table->foreignUuid('ecd_parent_id')->constrained('ecd_parents')->cascadeOnDelete();
            $table->unique(['ecd_child_id', 'ecd_parent_id']);
        });

        Schema::create('ecd_growth_records', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('ecd_child_id')->constrained('ecd_children')->cascadeOnDelete();
            $table->date('recorded_at');
            $table->decimal('weight_kg', 5, 2);
            $table->decimal('height_cm', 5, 2);
            $table->decimal('muac_cm', 4, 2)->nullable();
            $table->text('notes')->nullable();
            $table->timestamps();
            $table->index(['ecd_child_id', 'recorded_at']);
        });

        Schema::create('ecd_attendance', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('ecd_child_id')->constrained('ecd_children')->cascadeOnDelete();
            $table->date('date');
            $table->string('status')->default('present');
            $table->foreignId('recorded_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
            $table->unique(['ecd_child_id', 'date']);
        });

        Schema::create('ecd_health_records', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('ecd_child_id')->constrained('ecd_children')->cascadeOnDelete();
            $table->date('record_date');
            $table->string('condition');
            $table->text('treatment')->nullable();
            $table->string('referral')->nullable();
            $table->text('notes')->nullable();
            $table->timestamps();
        });

        Schema::create('ecd_staff', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('ecd_center_id')->nullable()->constrained('ecd_centers')->nullOnDelete();
            $table->string('full_name');
            $table->string('role');
            $table->string('phone');
            $table->string('email')->nullable();
            $table->date('start_date')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('ecd_staff');
        Schema::dropIfExists('ecd_health_records');
        Schema::dropIfExists('ecd_attendance');
        Schema::dropIfExists('ecd_growth_records');
        Schema::dropIfExists('ecd_child_parent');
        Schema::dropIfExists('ecd_parents');
        Schema::dropIfExists('ecd_children');
        Schema::dropIfExists('ecd_centers');
    }
};
