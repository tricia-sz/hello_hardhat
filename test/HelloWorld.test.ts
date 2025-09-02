import { expect } from "chai";
import { network } from "hardhat";

const { ethers } = await network.connect();

describe("Hello World", function () {
  it("Should be hello world", async function () {
    const instace = await ethers.deployContract("HelloWorld");

   const actual = await instace.helloWorld();
   const expected = "Hello World";
   
   expect(actual == expected, "The are not equal");
  });
});
