import { HardhatEthersSigner } from "@nomicfoundation/hardhat-ethers/signers";
import { ethers, fhevm } from "hardhat";
import { WaterIntake, WaterIntake__factory } from "../types";
import { expect } from "chai";
import { FhevmType } from "@fhevm/hardhat-plugin";

type Signers = {
  deployer: HardhatEthersSigner;
  alice: HardhatEthersSigner;
  bob: HardhatEthersSigner;
};

async function deployFixture() {
  const factory = (await ethers.getContractFactory("WaterIntake")) as WaterIntake__factory;
  const waterIntakeContract = (await factory.deploy()) as WaterIntake;
  const waterIntakeContractAddress = await waterIntakeContract.getAddress();

  return { waterIntakeContract, waterIntakeContractAddress };
}

describe("WaterIntake", function () {
  let signers: Signers;
  let waterIntakeContract: WaterIntake;
  let waterIntakeContractAddress: string;

  before(async function () {
    const ethSigners: HardhatEthersSigner[] = await ethers.getSigners();
    signers = { deployer: ethSigners[0], alice: ethSigners[1], bob: ethSigners[2] };
  });

  beforeEach(async function () {
    // Check whether the tests are running against an FHEVM mock environment
    if (!fhevm.isMock) {
      console.warn(`This hardhat test suite cannot run on Sepolia Testnet`);
      this.skip();
    }

    ({ waterIntakeContract, waterIntakeContractAddress } = await deployFixture());
  });

  it("encrypted total should be uninitialized after deployment", async function () {
    const encryptedTotal = await waterIntakeContract.getTotalIntake();
    // Expect initial total to be bytes32(0) after deployment,
    // (meaning the encrypted total value is uninitialized)
    expect(encryptedTotal).to.eq(ethers.ZeroHash);
  });

  it("encrypted day count should be uninitialized after deployment", async function () {
    const encryptedDayCount = await waterIntakeContract.getDayCount();
    expect(encryptedDayCount).to.eq(ethers.ZeroHash);
  });

  it("add daily intake of 500ml", async function () {
    const clearIntake = 500;
    
    // Encrypt 500ml as a euint32
    const encryptedIntake = await fhevm
      .createEncryptedInput(waterIntakeContractAddress, signers.alice.address)
      .add32(clearIntake)
      .encrypt();

    const tx = await waterIntakeContract
      .connect(signers.alice)
      .addDailyIntake(encryptedIntake.handles[0], encryptedIntake.inputProof);
    await tx.wait();

    const encryptedTotal = await waterIntakeContract.getTotalIntake();
    const clearTotal = await fhevm.userDecryptEuint(
      FhevmType.euint32,
      encryptedTotal,
      waterIntakeContractAddress,
      signers.alice,
    );

    const encryptedDayCount = await waterIntakeContract.getDayCount();
    const clearDayCount = await fhevm.userDecryptEuint(
      FhevmType.euint32,
      encryptedDayCount,
      waterIntakeContractAddress,
      signers.alice,
    );

    expect(clearTotal).to.eq(clearIntake);
    expect(clearDayCount).to.eq(1);
  });

  it("add multiple daily intakes and verify total", async function () {
    const intakes = [500, 750, 1000, 600];
    let expectedTotal = 0;

    for (const intake of intakes) {
      expectedTotal += intake;
      
      const encryptedIntake = await fhevm
        .createEncryptedInput(waterIntakeContractAddress, signers.alice.address)
        .add32(intake)
        .encrypt();

      const tx = await waterIntakeContract
        .connect(signers.alice)
        .addDailyIntake(encryptedIntake.handles[0], encryptedIntake.inputProof);
      await tx.wait();
    }

    const encryptedTotal = await waterIntakeContract.getTotalIntake();
    const clearTotal = await fhevm.userDecryptEuint(
      FhevmType.euint32,
      encryptedTotal,
      waterIntakeContractAddress,
      signers.alice,
    );

    const encryptedDayCount = await waterIntakeContract.getDayCount();
    const clearDayCount = await fhevm.userDecryptEuint(
      FhevmType.euint32,
      encryptedDayCount,
      waterIntakeContractAddress,
      signers.alice,
    );

    expect(clearTotal).to.eq(expectedTotal);
    expect(clearDayCount).to.eq(intakes.length);
  });
});

