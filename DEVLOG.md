# Tue Apr 21 11:04:25 AM EDT 2026
Going to have to commit harder to some testing. Actually run the BradleyTerry2 via python to 
generate test data. Investigate it's iterations and tolerance. Also work on intuition around
normalization.

Newman states that formula 26 is the same as adding 2 fictitious games per player, one won and one
lost. This will dilute the information in the data, but is needed for non-connected graphs. 
Intuitively, as you add more fictitious games in that manner strength scores will approach the same
value for all players. 

I suspect this is the source of my error with regard to BradleyTerry2. They may do 1 game, or .5
games etc. In addition, if I checked if the graph was strongly connected before deciding which 
formula to use, this would give better results. For now, I consider this out of scope to this
lib, but I should be more explicit in the readme of the effect of the fictitious games.


# Sun Apr 19 06:40:02 PM EDT 2026
Working to get this ready for public release ran into some annoying issues while trying to setup
tests.

I'm not converging on the same valus as 
https://ellakaye.github.io/BradleyTerryScalable/articles/BradleyTerryScalable.html

I'm within 2 decimal places on the pairwise odds, but not 3 decimal places. I was working under the
assumption that we should be converging on the same solution and this feels high to me.

things to look into 
 - How that other lib handls non-strongly connected graphs. I believe fictitious games.
 - table on website vs actual results from python. At least for strongly connected graphs my intuition
is that any method with enough iterations should get the same result.
 - How much error should realistically be expected

---

legacy notes to address
 - Better build system for wrapper, preserving comments without `/*!`.
 - `TOLERANCE` and `MAX_ITERATIONS` as arguments

