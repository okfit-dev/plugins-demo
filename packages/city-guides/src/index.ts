/**
 * An okfit plugin for guides to a city, and the names of the two example guides in this package. The files of each guide
 * are under `@okfit/city-guides/guides/<name>/`.
 *
 * @packageDocumentation
 */
import { definePlugin } from "@okfit/sdk";

/** Each guide's own config adds the values: the plugin cannot know the parts of a city. */
const neighbourhood = {
	description: "The part of the city it is in. The guide's own config lists the allowed values.",
} as const;

const description = { heading: "Description", min_words: 25 } as const;

/**
 * The name of every guide, which is also the name of its directory.
 *
 * @public
 */
export const guides = ["calder-falls", "port-ellery"] as const;

/**
 * The name of a guide.
 *
 * @public
 */
export type Guide = (typeof guides)[number];

/**
 * The plugin: what a guide to a city is made of. `okfit new` asks for the required fields of a type.
 *
 * @public
 */
const cityGuides = definePlugin({
	name: "city-guides",
	description: "Pages for a guide to a city: where to eat, what to see and where to stay.",
	types: {
		Restaurant: {
			description: "A place to eat.",
			guidance:
				"One per place. Say what it is like to eat there and who it suits. Give facts a visitor can act on, not praise.",
			required: ["neighbourhood", "price-range", "cuisine"],
			fields: {
				neighbourhood,
				"price-range": {
					description: "What a main dish costs.",
					values: {
						budget: "Under 15 for a main dish.",
						moderate: "15 to 30 for a main dish.",
						expensive: "Over 30 for a main dish.",
					},
				},
				cuisine: {
					description: "The main kind of food it serves.",
					values: {
						bakery: "Bread, pastry and light meals.",
						grill: "Food cooked over fire or coals.",
						noodles: "Noodle soups and stir-fried noodles.",
						seafood: "Mostly fish and shellfish.",
						vegetarian: "No meat or fish.",
					},
				},
			},
			shape: {
				order: ["description", "menu"],
				sections: { description, menu: { heading: "Menu", required: false, contains: ["list"] } },
			},
		},
		Sightseeing: {
			description: "A place to see or a thing to do.",
			guidance:
				"One per place. Say what a visitor sees and how long it takes. Put tickets, clothing and access under Prepare for your trip.",
			required: ["neighbourhood"],
			fields: { neighbourhood },
			shape: {
				order: ["description", "prepare"],
				sections: { description, prepare: { heading: "Prepare for your trip", required: false } },
			},
		},
		Hotel: {
			description: "A place to stay.",
			guidance:
				"One per place. Say what the rooms are like and what is near. Link to the restaurants and sights a guest can walk to.",
			required: ["neighbourhood", "price-range"],
			fields: {
				neighbourhood,
				"price-range": {
					description: "What a double room costs for one night.",
					values: {
						budget: "Under 90 a night.",
						moderate: "90 to 180 a night.",
						expensive: "Over 180 a night.",
					},
				},
			},
			shape: {
				order: ["description", "nearby"],
				sections: { description, nearby: { heading: "Nearby", required: false, min_links: 1 } },
			},
		},
	},
	tags: {
		"kid-friendly": { description: "Suits a visit with children." },
		takeaway: { description: "Food can be taken away." },
		outdoor: { description: "Mostly outside, so the weather matters." },
		"step-free": { description: "Can be reached and used without steps." },
	},
	profiles: {
		"city-guide": {
			description: "A guide to one city: where to eat, what to see and where to stay.",
			concepts: { required: ["title", "description"] },
			bundle: { non_concepts: ["**/README.md"] },
			layout: {
				directories: [
					{ directory: "restaurants", type: "Restaurant" },
					{ directory: "sights", type: "Sightseeing" },
					{ directory: "hotels", type: "Hotel" },
				],
			},
		},
	},
});

export default cityGuides;
