const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("MyToken", () => {
  let token, a;
  beforeEach(async () => {
    [a] = await ethers.getSigners();
    token = await ethers.deployContract("MyToken");
    await token.mint(a.address, 100);
  });

  it("adds minted tokens to the balance and the total", async () => {
    expect(await token.balances(a.address)).to.equal(100);
    expect(await token.totalSupply()).to.equal(100);
  });

  it("takes burned tokens away from both", async () => {
    await token.burn(a.address, 30);
    expect(await token.balances(a.address)).to.equal(70);
    expect(await token.totalSupply()).to.equal(70);
  });

  it("won't burn more than there is", async () => {
    await expect(token.burn(a.address, 101)).to.be.revertedWith("Not enough tokens to burn");
  });
});
