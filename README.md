# My first token

The smallest useful token: a name, a symbol, a total and a list of who has what. Written from scratch, without a library, to see how the numbers move.

- `mint` adds to a balance and to the total.
- `burn` takes away from both, and refuses if there isn't enough.

It's called My Unique Token, symbol MUT.

## Try it

```sh
npm install
npm test
```

Three tests run on your own machine, with no wallet. You can also paste `contracts/TokenContract.sol` into [Remix](https://remix.ethereum.org).

## Worth knowing

Anyone can mint or burn for any address, because that's what the exercise asked for. It isn't an ERC-20 and shouldn't hold value. For one with proper permissions, see [CoffeeShopToken](https://github.com/SUPREME-AKASH-DEVELOPER/CoffeeShopToken-ERC20-Token-Project).

Made for the Metacrafters Ethereum beginner course.
