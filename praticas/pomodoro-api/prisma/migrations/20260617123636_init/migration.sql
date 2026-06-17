-- AlterTable
ALTER TABLE `task` MODIFY `completeDate` VARCHAR(191) NULL,
    MODIFY `interruptDate` VARCHAR(191) NULL,
    MODIFY `startDate` VARCHAR(191) NOT NULL;
